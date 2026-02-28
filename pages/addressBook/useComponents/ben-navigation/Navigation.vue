<template>
	<view class="navigation" :style="{background: background,backgroundSize:'cover'}">
		<view class="navigation-statusBar" >
		</view>
		<view :class="[!onlyLogo && !onlyTitle ? 'navigation-contentNormal' : 'navigation-content']">
			<!-- <Images v-if="onlyLogo" width="100rpx" height="56rpx" :imgPath="LogoPath" /> -->
			<!-- 仅图片 和 仅文字标题 只可以生效一种。其他类型使用插槽 -->
			<view v-if="onlyTitle" :style="{'font-size':fontSize,'font-weight':fontWeight }">
				{{titleText}}
			</view>
			<!-- 自定义插槽内容仅在非图片 && 非文字模式下生效 -->
			<slot v-if="!onlyLogo && !onlyTitle"></slot>
		</view>
	</view>
</template>

<script>
	// import Images from '../image/image.vue'
	export default {
		name: "Navigation",
		components: {
			// Images
		},
		props: {
			// 仅图片
			onlyLogo: {
				type: Boolean,
				default: false
			},
			onlyTitle: {
				type: Boolean,
				default: true
			},
			// 仅标题
			titleText: {
				type: String,
				default: '自定义Navigation'
			},
			// 文字
			fontSize: {
				type: String,
				default: '32rpx'
			},
			fontWeight: {
				type: Number,
				default: 500
			},
			// 图片路径
			LogoPath: {
				type: String,
				default: ''
			},
			background:{
				type: String,
				default: `url('../../static/home/searchBg.png')`
			}

		},
		onReady: function() {
			let _that = this
			uni.getSystemInfo({
				success: (e) => {
					_that.statusHeight = e.statusBarHeight + 'px'
				}
			})
		},
		data() {
			return {
				statusHeight: '0px',
			};
		}
	}
</script>
<!--  -->
<style lang="scss">
	.navigation {
		width: 100%;
		position: fixed;
		// background: #fff;
		top: 0;
		z-index: 1100;
		// background: url($backUrl+'home/searchBg.png') no-repeat;
		// background-size: cover;
		&-statusBar {
			width: 100%;
			height: var(--status-bar-height);
		}

		&-content {
			width: 100%;
			height: 88rpx;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
</style>
