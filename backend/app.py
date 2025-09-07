from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
from datetime import datetime
import os
import json

app = Flask(__name__)

# Configuration
app.config['SECRET_KEY'] = 'your-secret-key-change-in-production'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///echotwin.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'jwt-secret-key-change-in-production'
app.config['UPLOAD_FOLDER'] = 'uploads/audio'
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB max file size

# Initialize extensions
db = SQLAlchemy(app)
jwt = JWTManager(app)
CORS(app)

# Create upload directory if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Database Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    uid = db.Column(db.String(100), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128))
    display_name = db.Column(db.String(100))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime, default=datetime.utcnow)
    total_recordings = db.Column(db.Integer, default=0)
    total_summaries = db.Column(db.Integer, default=0)

    summaries = db.relationship('Summary', backref='user', lazy=True)
    recordings = db.relationship('Recording', backref='user', lazy=True)

class Summary(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    date = db.Column(db.DateTime, nullable=False)
    duration = db.Column(db.String(50))
    participants = db.Column(db.Text)  # JSON string
    highlights = db.Column(db.Text)  # JSON string
    action_items = db.Column(db.Text)  # JSON string
    key_insights = db.Column(db.Text)  # JSON string
    sentiment = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Recording(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    duration = db.Column(db.Integer)  # in seconds
    file_path = db.Column(db.String(500))
    transcript = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), default='recording')  # recording, completed, processing, error

# Helper functions
def serialize_summary(summary):
    return {
        'id': summary.id,
        'userId': summary.user.uid,
        'title': summary.title,
        'date': summary.date.isoformat(),
        'duration': summary.duration,
        'participants': json.loads(summary.participants) if summary.participants else [],
        'highlights': json.loads(summary.highlights) if summary.highlights else [],
        'actionItems': json.loads(summary.action_items) if summary.action_items else [],
        'keyInsights': json.loads(summary.key_insights) if summary.key_insights else [],
        'sentiment': summary.sentiment,
        'createdAt': summary.created_at.isoformat()
    }

def serialize_recording(recording):
    return {
        'id': recording.id,
        'userId': recording.user.uid,
        'title': recording.title,
        'duration': recording.duration,
        'fileUrl': f'/uploads/audio/{os.path.basename(recording.file_path)}' if recording.file_path else None,
        'filePath': recording.file_path,
        'transcript': recording.transcript,
        'createdAt': recording.created_at.isoformat(),
        'status': recording.status
    }

def serialize_user(user):
    return {
        'uid': user.uid,
        'email': user.email,
        'displayName': user.display_name,
        'createdAt': user.created_at.isoformat(),
        'lastLogin': user.last_login.isoformat(),
        'totalRecordings': user.total_recordings,
        'totalSummaries': user.total_summaries
    }

# Routes
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    display_name = data.get('displayName')

    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'Email already registered'}), 400

    # Generate a simple UID (in production, use UUID)
    uid = f"user_{len(User.query.all()) + 1}"

    user = User(
        uid=uid,
        email=email,
        password_hash=generate_password_hash(password),
        display_name=display_name
    )

    db.session.add(user)
    db.session.commit()

    access_token = create_access_token(identity=uid)
    return jsonify({
        'access_token': access_token,
        'user': serialize_user(user)
    }), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({'error': 'Invalid credentials'}), 401

    user.last_login = datetime.utcnow()
    db.session.commit()

    access_token = create_access_token(identity=user.uid)
    return jsonify({
        'access_token': access_token,
        'user': serialize_user(user)
    })

@app.route('/api/users/profile', methods=['GET'])
@jwt_required()
def get_user_profile():
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    if not user:
        return jsonify({'error': 'User not found'}), 404

    return jsonify(serialize_user(user))

@app.route('/api/users/profile', methods=['PUT'])
@jwt_required()
def update_user_profile():
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    if not user:
        return jsonify({'error': 'User not found'}), 404

    data = request.get_json()
    if 'displayName' in data:
        user.display_name = data['displayName']

    db.session.commit()
    return jsonify(serialize_user(user))

@app.route('/api/summaries', methods=['POST'])
@jwt_required()
def create_summary():
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    data = request.get_json()
    summary = Summary(
        user_id=user.id,
        title=data['title'],
        date=datetime.fromisoformat(data['date']),
        duration=data.get('duration'),
        participants=json.dumps(data.get('participants', [])),
        highlights=json.dumps(data.get('highlights', [])),
        action_items=json.dumps(data.get('actionItems', [])),
        key_insights=json.dumps(data.get('keyInsights', [])),
        sentiment=data.get('sentiment')
    )

    db.session.add(summary)
    user.total_summaries += 1
    db.session.commit()

    return jsonify(serialize_summary(summary)), 201

@app.route('/api/summaries', methods=['GET'])
@jwt_required()
def get_user_summaries():
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    summaries = Summary.query.filter_by(user_id=user.id).order_by(Summary.created_at.desc()).all()
    return jsonify([serialize_summary(s) for s in summaries])

@app.route('/api/summaries/<int:summary_id>', methods=['GET'])
@jwt_required()
def get_summary(summary_id):
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    summary = Summary.query.filter_by(id=summary_id, user_id=user.id).first()
    if not summary:
        return jsonify({'error': 'Summary not found'}), 404

    return jsonify(serialize_summary(summary))

@app.route('/api/recordings', methods=['POST'])
@jwt_required()
def create_recording():
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    data = request.get_json()
    recording = Recording(
        user_id=user.id,
        title=data['title'],
        duration=data.get('duration', 0),
        transcript=data.get('transcript'),
        status=data.get('status', 'recording')
    )

    db.session.add(recording)
    user.total_recordings += 1
    db.session.commit()

    return jsonify(serialize_recording(recording)), 201

@app.route('/api/recordings', methods=['GET'])
@jwt_required()
def get_user_recordings():
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    recordings = Recording.query.filter_by(user_id=user.id).order_by(Recording.created_at.desc()).all()
    return jsonify([serialize_recording(r) for r in recordings])

@app.route('/api/recordings/<int:recording_id>', methods=['GET'])
@jwt_required()
def get_recording(recording_id):
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    recording = Recording.query.filter_by(id=recording_id, user_id=user.id).first()
    if not recording:
        return jsonify({'error': 'Recording not found'}), 404

    return jsonify(serialize_recording(recording))

@app.route('/api/recordings/<int:recording_id>', methods=['PUT'])
@jwt_required()
def update_recording(recording_id):
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    recording = Recording.query.filter_by(id=recording_id, user_id=user.id).first()
    if not recording:
        return jsonify({'error': 'Recording not found'}), 404

    data = request.get_json()
    if 'status' in data:
        recording.status = data['status']
    if 'transcript' in data:
        recording.transcript = data['transcript']

    db.session.commit()
    return jsonify(serialize_recording(recording))

@app.route('/api/recordings/<int:recording_id>/upload', methods=['POST'])
@jwt_required()
def upload_audio(recording_id):
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    recording = Recording.query.filter_by(id=recording_id, user_id=user.id).first()
    if not recording:
        return jsonify({'error': 'Recording not found'}), 404

    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    filename = secure_filename(f"{recording_id}_{file.filename}")
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)

    recording.file_path = filepath
    recording.status = 'completed'
    db.session.commit()

    return jsonify({
        'message': 'File uploaded successfully',
        'fileUrl': f'/uploads/audio/{filename}'
    })

@app.route('/api/analytics', methods=['GET'])
@jwt_required()
def get_analytics():
    current_user_uid = get_jwt_identity()
    user = User.query.filter_by(uid=current_user_uid).first()

    summaries = Summary.query.filter_by(user_id=user.id).all()

    # Generate analytics data similar to Firebase service
    total_recordings = user.total_recordings
    total_summaries = len(summaries)

    # Activity data (simplified)
    activity_data = []
    week_count = {}
    for summary in summaries:
        week = summary.created_at.strftime('%U')
        week_count[week] = week_count.get(week, 0) + 1

    for week, count in sorted(week_count.items())[-4:]:
        activity_data.append({'x': f'Week {week}', 'y': count})

    # Word frequency (simplified)
    word_count = {}
    for summary in summaries:
        text = ' '.join([
            summary.title,
            ' '.join(json.loads(summary.highlights) if summary.highlights else []),
            ' '.join(json.loads(summary.key_insights) if summary.key_insights else [])
        ]).lower()
        words = [w for w in text.split() if len(w) > 3]
        for word in words:
            word_count[word] = word_count.get(word, 0) + 1

    word_frequency = [
        {'text': word, 'size': count * 2}
        for word, count in sorted(word_count.items(), key=lambda x: x[1], reverse=True)[:8]
    ]

    # Recording types (placeholder)
    recording_types = [
        {'x': 'Meetings', 'y': int(total_summaries * 0.35)},
        {'x': 'Calls', 'y': int(total_summaries * 0.25)},
        {'x': 'Notes', 'y': int(total_summaries * 0.2)},
        {'x': 'Ideas', 'y': int(total_summaries * 0.2)}
    ]

    # Weekly trend
    weekly_trend = [
        {'x': 'Mon', 'y': 0},
        {'x': 'Tue', 'y': 0},
        {'x': 'Wed', 'y': 0},
        {'x': 'Thu', 'y': 0},
        {'x': 'Fri', 'y': 0},
        {'x': 'Sat', 'y': 0},
        {'x': 'Sun', 'y': 0}
    ]

    return jsonify({
        'userId': current_user_uid,
        'totalRecordings': total_recordings,
        'totalSummaries': total_summaries,
        'activityData': activity_data,
        'wordFrequency': word_frequency,
        'recordingTypes': recording_types,
        'weeklyTrend': weekly_trend
    })

@app.route('/uploads/audio/<filename>')
def get_audio_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000)
