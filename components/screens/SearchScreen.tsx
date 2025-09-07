import React, { useState, useRef } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Animated, ActivityIndicator } from 'react-native';
import { useTheme } from '../ThemeContext';

interface SearchScreenProps {
  navigation: any;
}

export default function SearchScreen({ navigation }: SearchScreenProps) {
  const { theme } = useTheme();
  const [searchText, setSearchText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['meeting', 'project', 'client']);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const searchAnimation = useRef(new Animated.Value(1)).current;
  const inputRef = useRef<TextInput>(null);

  const backgroundColor = theme === 'dark' ? '#121212' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const mutedTextColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const cardColor = theme === 'dark' ? '#1A1A1A' : '#F5F5F5';
  const inputBgColor = theme === 'dark' ? '#1F2937' : '#F9FAFB';
  const inputTextColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const accentColor = '#7B2FF7';

  // Dummy data for MemoryBank
  const dummyData = [
    { id: 1, title: 'Team Meeting Notes', content: 'Discussed project timeline and deliverables.', date: '2023-10-01', type: 'meeting' },
    { id: 2, title: 'Client Call Insights', content: 'Client requested changes to the design.', date: '2023-10-02', type: 'client' },
    { id: 3, title: 'Project Discussion', content: 'Brainstormed new features for the app.', date: '2023-10-03', type: 'project' },
    { id: 4, title: 'Personal Journal', content: 'Reflections on daily goals and achievements.', date: '2023-10-04', type: 'personal' },
    { id: 5, title: 'Meeting Summary', content: 'Key points from the weekly standup.', date: '2023-10-05', type: 'meeting' },
  ];

  const handleSearchFocus = () => {
    setIsFocused(true);
    Animated.spring(searchAnimation, {
      toValue: 1.02,
      useNativeDriver: true,
    }).start();
  };

  const handleSearchBlur = () => {
    setIsFocused(false);
    Animated.spring(searchAnimation, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handleClearSearch = () => {
    setSearchText('');
    inputRef.current?.focus();
  };

  const handleRecentSearch = (term: string) => {
    setSearchText(term);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  const filteredData = dummyData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchText.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || item.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const renderItem = ({ item, index }: { item: typeof dummyData[0], index: number }) => {
    return (
      <TouchableOpacity
        style={[styles.resultItem, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}
        onPress={() => navigation.navigate('MemoryBank')}
        activeOpacity={0.8}
      >
        <View style={styles.resultHeader}>
          <Text style={[styles.resultTitle, { color: textColor }]}>{item.title}</Text>
          <Text style={[styles.resultType, { color: accentColor }]}>{item.type}</Text>
        </View>
        <Text style={[styles.resultContent, { color: mutedTextColor }]} numberOfLines={2}>
          {item.content}
        </Text>
        <Text style={[styles.resultDate, { color: mutedTextColor }]}>{item.date}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: textColor }]}>Search</Text>

        {/* Enhanced Search Bar */}
        <Animated.View
          style={[
            styles.searchContainer,
            {
              backgroundColor: inputBgColor,
              shadowColor: theme === 'dark' ? '#000' : '#000',
              transform: [{ scale: searchAnimation }],
            }
          ]}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            ref={inputRef}
            style={[styles.searchInput, { color: inputTextColor }]}
            placeholder="Search in Memory Bank..."
            placeholderTextColor={mutedTextColor}
            value={searchText}
            onChangeText={(text) => {
              setSearchText(text);
              if (text.length > 0 && !isLoading) {
                setIsLoading(true);
                setTimeout(() => setIsLoading(false), 300);
              }
            }}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch} style={styles.clearButton}>
              <Text style={[styles.clearIcon, { color: mutedTextColor }]}>✕</Text>
            </TouchableOpacity>
          )}
          {isLoading && <ActivityIndicator size="small" color={accentColor} />}
        </Animated.View>

        {/* Filter Buttons */}
        <View style={styles.filterContainer}>
          {['all', 'meeting', 'project', 'client', 'personal'].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                {
                  backgroundColor: selectedFilter === filter ? accentColor : cardColor,
                  shadowColor: theme === 'dark' ? '#000' : '#000'
                }
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color: selectedFilter === filter ? '#FFFFFF' : textColor
                  }
                ]}
              >
                {filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Searches */}
        {searchText.length === 0 && recentSearches.length > 0 && (
          <View style={styles.recentContainer}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>Recent Searches</Text>
            <View style={styles.recentTags}>
              {recentSearches.map((term, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.recentTag, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}
                  onPress={() => handleRecentSearch(term)}
                >
                  <Text style={[styles.recentTagText, { color: textColor }]}>{term}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Results */}
        <View style={styles.resultsContainer}>
          <View style={styles.resultsHeader}>
            <Text style={[styles.resultsTitle, { color: textColor }]}>
              {isLoading ? 'Searching...' : `${filteredData.length} Results`}
            </Text>
            {filteredData.length > 0 && (
              <Text style={[styles.resultsSubtitle, { color: mutedTextColor }]}>
                {selectedFilter !== 'all' ? `Filtered by ${selectedFilter}` : ''}
              </Text>
            )}
          </View>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={accentColor} />
              <Text style={[styles.loadingText, { color: mutedTextColor }]}>Searching...</Text>
            </View>
          ) : filteredData.length === 0 && searchText.length > 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyIcon, { color: mutedTextColor }]}>🔍</Text>
              <Text style={[styles.emptyTitle, { color: textColor }]}>No results found</Text>
              <Text style={[styles.emptySubtitle, { color: mutedTextColor }]}>
                Try adjusting your search terms or filters
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredData}
              renderItem={renderItem}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContainer}
            />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 24,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  resultsContainer: {
    flex: 1,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  resultItem: {
    padding: 16,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 12,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  resultType: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: 'rgba(123, 47, 247, 0.1)',
  },
  resultContent: {
    fontSize: 14,
    marginBottom: 8,
  },
  resultDate: {
    fontSize: 12,
  },
  clearButton: {
    padding: 4,
    marginLeft: 8,
  },
  clearIcon: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  recentContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  recentTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recentTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recentTagText: {
    fontSize: 14,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultsSubtitle: {
    fontSize: 14,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    marginTop: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
});
