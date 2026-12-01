<script setup lang="ts">
interface Props {
  content: {
    name: string
    content: string
  }[]
}

const props = defineProps<Props>()

const animationDuration = computed(() => { // Calculate animation duration
  const timePerChar = 0.2 // Assume each character needs 0.2 seconds
  const totalChars = props.content.reduce((total: number, item: Recordable) => total + item.content.length + 32, 0) // Calculate the total number of characters in all content
  return totalChars * timePerChar // Return animation duration
})

/**
 * Click marquee content
 */
async function marqueeHandle() {

}
</script>

<template>
  <div class="marquee__wrap">
    <div class="marquee__content" :style="`--animation-duration: ${animationDuration}s`">
      <label v-for="item in content" :key="item.name" class="marquee__item" @click="marqueeHandle">{{ item.content }}</label>
    </div>
  </div>
</template>

<style>
.marquee__wrap {
	width: 100%;
	overflow: hidden;
	container-type: inline-size; /* 让 cqw 以跑马灯容器宽度为基准 */
}

.marquee__content {
	width: max-content;
	display: flex;
	animation: marquee var(--animation-duration) linear infinite;
}

.marquee__item {
	white-space: nowrap;
	margin-right: 100cqw; /* 条目间隔一个容器宽度 */
}

@keyframes marquee {
0% {
		transform: translate3d(100cqw, 0, 0); /* 从容器最右侧开始 */
	}
100% {
		transform: translate3d(calc(100cqw - 100%), 0, 0); /* 文字刚好完全移出左侧 */
	}
}
</style>
