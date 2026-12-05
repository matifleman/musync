import { AnimatedPressable } from "@/components/AnimatedPressable";
import ConfirmModal from '@/components/ConfirmModal';
import FeedSkeleton from '@/components/skeletons/FeedSkeleton';
import Post from "@/components/Post";
import { COLORS } from "@/constants/Colors";
import { FONTS } from "@/constants/Fonts";
import { useSession } from "@/contexts/AuthContext";
import { FEED_MODE_QUERY_KEY, FeedMode, usePosts } from "@/hooks/usePosts";
import { Post as PostType } from "@/types/Post.type";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { InfiniteData, useQueryClient } from "@tanstack/react-query";
import { useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

const FEED_TABS: { mode: FeedMode; label: string }[] = [
  { mode: "following", label: "Following" },
  { mode: "for-you", label: "For You" },
];

const EMPTY_TEXT: Record<FeedMode, string> = {
  "following": "Start following people to watch posts 🫂",
  "for-you": "No posts yet. Be the first to share some music 🎶",
};

export default function Index() {

  const { signOut } = useSession();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [mode, setMode] = useState<FeedMode>("following");
  const queryClient = useQueryClient();
  const {
    data,
    isLoading,
    isRefetching,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePosts(mode);

  // Offset paging can return the same post twice if someone posts while the
  // user is scrolling, so keep only the first occurrence of each id.
  const posts = useMemo(() => {
    const seen = new Set<number>();
    return (data?.pages.flat() ?? []).filter((post) => {
      if (seen.has(post.id)) return false;
      seen.add(post.id);
      return true;
    });
  }, [data]);

  const handleEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  };

  // Drop every page but the first before refetching, so pull-to-refresh goes
  // back to page 1 while the current list stays on screen.
  const handleRefresh = () => {
    queryClient.setQueryData<InfiniteData<PostType[]>>(FEED_MODE_QUERY_KEY(mode), (old) =>
      old ? { pages: old.pages.slice(0, 1), pageParams: old.pageParams.slice(0, 1) } : old
    );
    refetch();
  };

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.appName}>Musync</Text>
        <AnimatedPressable>
          <MaterialIcons name="logout" size={24} color={COLORS.lightBlueX2} onPress={() => setShowLogoutConfirm(true)} />
        </AnimatedPressable>
        <ConfirmModal
          visible={showLogoutConfirm}
          title="Confirm logout"
          message="Are you sure you want to log out?"
          confirmLabel="Log out"
          onCancel={() => setShowLogoutConfirm(false)}
          onConfirm={() => {
            setShowLogoutConfirm(false);
            signOut();
          }}
        />
      </View>
      <View style={styles.tabs}>
        {FEED_TABS.map((tab) => (
          <AnimatedPressable key={tab.mode} style={styles.tab} onPress={() => setMode(tab.mode)}>
            <Text style={[styles.tabText, mode === tab.mode && styles.tabTextActive]}>{tab.label}</Text>
            {mode === tab.mode && <View style={styles.tabIndicator} />}
          </AnimatedPressable>
        ))}
      </View>
      {isLoading ? (
        <FeedSkeleton />
      ) : (
        <FlatList
          contentContainerStyle={styles.postsList}
          data={posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <Post post={item} />}
          showsVerticalScrollIndicator={false}
          refreshing={isRefetching && !isFetchingNextPage}
          onRefresh={handleRefresh}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          ListFooterComponent={isFetchingNextPage ? (
            <ActivityIndicator size="small" color={COLORS.white} style={styles.footerLoading} />
          ) : null}
          ListEmptyComponent={
            <Text style={styles.noPostsText}>{error ? `Failed to load posts: ${error.message}` : EMPTY_TEXT[mode]}</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: .5,
    borderBottomColor: COLORS.gray,
  },

  tabs: {
    flexDirection: "row",
    borderBottomWidth: .5,
    borderBottomColor: COLORS.gray,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
  },

  tabText: {
    fontFamily: FONTS.jetBrainsMono,
    fontSize: 15,
    color: COLORS.gray,
  },

  tabTextActive: {
    color: COLORS.lightBlueX2,
  },

  tabIndicator: {
    position: "absolute",
    bottom: 0,
    height: 2,
    width: "40%",
    backgroundColor: COLORS.lightBlueX2,
  },

  postsList: {
    paddingTop: 10,
  },

  appName: {
    fontFamily: FONTS.jetBrainsMono,
    fontSize: 20,
    color: COLORS.lightBlueX2,
  },

  footerLoading: {
    marginVertical: 16,
  },

  noPostsText: {
    textAlign: "center",
    fontSize: 18,
  },
})
