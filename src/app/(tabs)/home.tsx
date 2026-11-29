import React, { useRef, useState } from "react";
import { Pressable, FlatList, Text, View, Image } from "react-native";
import Video from 'react-native-video'
import { SafeAreaView } from "react-native-safe-area-context";
import { Easing, useSharedValue, withDelay, withSequence, withTiming } from "react-native-reanimated";
import { VastoIcon, useVastoTheme } from "@/assets/VastoAssets/src";
import { CommentsSheetModal } from "@/components/CommentsSheetModal";
import Data from "@/SampleData/Posts";

// Local static placeholder data for the Home Feed (`04 Home Feed`).
// Replace these literal blocks when wiring real feed endpoints later.

const post = new Data()
const postData = post.posts()


const PLACEHOLDER_STORIES = [
  {s1: { label: "Your story" }},
  {s2: { label: "Amina" }},
  {s3: { label: "Jay" }},
  {s4: { label: "Nia" }},
  {s5: { label: "Leo" }},
 ] as const;

const PLACEHOLDER_POST = {
  author: "amina.k",
  meta: "Nairobi • 2h ago",
  cardTitle: "MOMENTS THAT MOVE US",
  likesCount: "2.4k",
  commentsCount: 186,
  caption: "Little reminders to slow down and enjoy the view.",
} as const;

type FeedFilter = "forYou" | "following" | "nearby";


export default function HomeScreen() {

  const { theme } = useVastoTheme();

  // Local UI-only state for feed filter, like/bookmark toggles, and comments modal.
  const [activeFilter, setActiveFilter] = useState<FeedFilter>("forYou");
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);

  // Track last tap timestamp on the media card to detect double-tap like.
  const lastTapRef = useRef<number>(0);

  // Reanimated values for the double-tap heart burst overlay.
  const heartScale = useSharedValue(0);
  const heartOpacity = useSharedValue(0);

  const triggerHeartBurst = () => {
    heartOpacity.value = 1;
    heartScale.value = withSequence(
      withTiming(1.15, { duration: 180, easing: Easing.out(Easing.back(1.6)) }),
      withTiming(1, { duration: 100 }),
    );
    heartOpacity.value = withDelay(
      420,
      withTiming(0, { duration: 220, easing: Easing.out(Easing.quad) }),
    );
  };

  const handleCardPress = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      setIsLiked(true);
      triggerHeartBurst();
    }
    lastTapRef.current = now;
  };
  function StreamHeade(){
    return(
      <>
      {/* Top brand bar with action icons */}
        <View className="mb-3.5 flex-row items-center justify-between">
          <Text className="text-[24px] font-extrabold tracking-[-0.6px] text-vasto-text dark:text-vasto-textDark">
            vasto
          </Text>

          <View className="flex-row items-center gap-[18px]">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Search"
              hitSlop={8}
            >
              <VastoIcon name="search" size={21} color={theme.colors.text} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Activity"
              hitSlop={8}
            >
              <VastoIcon name="heart" size={21} color={theme.colors.text} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Messages"
              hitSlop={8}
            >
              <VastoIcon name="mail" size={21} color={theme.colors.text} />
            </Pressable>
          </View>
        </View>

        {/* Feed category tabs */}
        <View className="mb-[18px] flex-row items-center gap-5">
          <Pressable onPress={() => setActiveFilter("forYou")}>
            <Text
              className={`text-[15px] ${
                activeFilter === "forYou"
                  ? "font-bold text-vasto-primary"
                  : "font-medium text-vasto-textSecondary dark:text-vasto-textSecondaryDark"
              }`}
            >
              For you
            </Text>
          </Pressable>

          <Pressable onPress={() => setActiveFilter("following")}>
            <Text
              className={`text-[15px] ${
                activeFilter === "following"
                  ? "font-bold text-vasto-primary"
                  : "font-medium text-vasto-textSecondary dark:text-vasto-textSecondaryDark"
              }`}
            >
              Following
            </Text>
          </Pressable>

          <Pressable onPress={() => setActiveFilter("nearby")}>
            <Text
              className={`text-[15px] ${
                activeFilter === "nearby"
                  ? "font-bold text-vasto-primary"
                  : "font-medium text-vasto-textSecondary dark:text-vasto-textSecondaryDark"
              }`}
            >
              Nearby
            </Text>
          </Pressable>
        </View>

        {/* Story avatars row — each item written literally (no mapping) */}
        <View className="gap-4 pb-5 flex-row">
          {/* Story 1: Your story */}
          <View className="items-center gap-1.5">
            <View className="h-14 w-14 rounded-full bg-vasto-primary" />
            <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {PLACEHOLDER_STORIES[0].s1.label}
            </Text>
          </View>

          {/* Story 2: Amina */}
          <View className="items-center gap-1.5">
            <View className="h-14 w-14 rounded-full border-2 border-vasto-primary bg-vasto-secondary" />
            <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {PLACEHOLDER_STORIES[1].s2.label}
            </Text>
          </View>

          {/* Story 3: Jay */}
          <View className="items-center gap-1.5">
            <View className="h-14 w-14 rounded-full border-2 border-vasto-primary bg-vasto-accent" />
            <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {PLACEHOLDER_STORIES[2].s3.label}
            </Text>
          </View>

          {/* Story 4: Nia */}
          <View className="items-center gap-1.5">
            <View className="h-14 w-14 rounded-full bg-vasto-primary" />
            <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {PLACEHOLDER_STORIES[3].s4.label}
            </Text>
          </View>

          {/* Story 5: Leo */}
          <View className="items-center gap-1.5">
            <View className="h-14 w-14 rounded-full border-2 border-vasto-primary bg-vasto-secondary" />
            <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
              {PLACEHOLDER_STORIES[4].s5.label}
            </Text>
          </View>
        </View>
      </>
    )
  }

  return (
    <SafeAreaView
      edges={["top"]}
      className="flex-1 bg-vasto-bg dark:bg-vasto-bgDark px-4 pt-1.5 pb-6">

        <FlatList
         data={postData}
         ListHeaderComponent={()=> <StreamHeade/>}
         showsVerticalScrollIndicator={false}
         renderItem={({item})=>{
            return(
              
              <View className="h-auto justify-evenly gap-4 mb-9">
                {/* Author header */}
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2.5">
                    <Image source={{uri:item.profile_image}} className="h-[38px] w-[38px] rounded-full" />
                    <View>
                      <Text className="text-[14px] font-bold text-vasto-text dark:text-vasto-textDark">
                        {item.username}
                      </Text>
                      <Text className="text-[12px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                        {item.meta.location} • {item.meta.upload_time}
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Post options"
                    hitSlop={8}
                  >
                    <VastoIcon
                      name="more"
                      size={20}
                      color={theme.colors.textSecondary}
                    />
                  </Pressable>
                </View>

                {/* Post media card — fluid height/aspect scales cleanly on small phones; double-tap to like */}
                <View className={"w-dvw justify-center items-center"}>
                  <Pressable
                    onPress={handleCardPress}
                    className="aspect-square w-full"
                  >
                  { item.type === 'image' && <Image source={{uri:item.post.image}} className="w-full h-full rounded-xl" /> }
                  { /*item.type === 'video' && <Video source={{uri:item.post.video}} resizeMode="cover" repeat={true}   className="w-full h-full rounded-xl" /> */}
                  </Pressable>
                </View>

                {/* Engagement row */}
                <View className="flex-row items-center justify-between pt-0.5">
                  <View className="flex-row items-center gap-5">
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Like post"
                      onPress={() => setIsLiked((prev) => !prev)}
                      className="flex-row items-center gap-1.5"
                    >
                      <VastoIcon
                        name="heart"
                        size={20}
                        color={isLiked ? theme.colors.like : theme.colors.text}
                      />
                      <Text className="text-[14px] font-semibold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_POST.likesCount}
                      </Text>
                    </Pressable>

                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Open comments"
                      onPress={() => setCommentsOpen(true)}
                      className="flex-row items-center gap-1.5"
                    >
                      <VastoIcon name="message" size={20} color={theme.colors.text} />
                      <Text className="text-[14px] font-semibold text-vasto-text dark:text-vasto-textDark">
                        {PLACEHOLDER_POST.commentsCount}
                      </Text>
                    </Pressable>

                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Share post"
                      className="flex-row items-center gap-1.5"
                    >
                      <VastoIcon name="share" size={18} color={theme.colors.text} />
                      <Text className="text-[14px] font-semibold text-vasto-text dark:text-vasto-textDark">
                        Share
                      </Text>
                    </Pressable>
                  </View>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Bookmark post"
                    hitSlop={8}
                    onPress={() => setIsBookmarked((prev) => !prev)}
                  >
                    <VastoIcon
                      name="bookmark"
                      size={20}
                      color={
                        isBookmarked ? theme.colors.primary : theme.colors.textSecondary
                      }
                    />
                  </Pressable>
                </View>

                {/* Post caption & comments sheet trigger */}
                <Text className="text-[13px] leading-[19px] text-vasto-text dark:text-vasto-textDark">
                  <Text className="font-bold">{item.post.caption} </Text>
                  {PLACEHOLDER_POST.caption}
                </Text>

                <Pressable onPress={() => setCommentsOpen(true)}>
                  <Text className="text-[13px] text-vasto-textSecondary dark:text-vasto-textSecondaryDark">
                    View all {PLACEHOLDER_POST.commentsCount} comments
                  </Text>
                </Pressable>
              </View>
            )
         }}
         keyExtractor={(item)=>item.post_id}
        />
        
      

      {/* Bottom comments modal (`02_Comments_Sheet_Home`) */}
      <CommentsSheetModal
        visible={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        commentCount={PLACEHOLDER_POST.commentsCount}
      />
    </SafeAreaView>
  );
}
