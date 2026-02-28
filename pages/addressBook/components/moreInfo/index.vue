<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view>
						<text class="cuIcon-back" @click="back_"></text>
					</view>
					<view class="text-333 fu-fs28 text-weight-400">
						更多
					</view>
					<view>
					</view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{paddingTop: 100 + StatusBar + 'rpx'}">
		</view>
		<view class="padding-right-32 padding-left-32 bg-white">
			<view class="flex align-center justify-between">
				<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']"
					class="fu-fs28 text-333 padding-top-32 padding-bottom-32">
					我和他的共同群聊
				</view>
				<view class="flex align-center">
					<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' :'fu-fs40']">
						{{form.group_count}}个
					</view>
					<!-- <image src="../../../../static/my/right-icon1.png" class="width-40 height-40" mode=""></image> -->
				</view>
			</view>
		</view>
		<view class="margin-top-13 bg-white padding-right-32 padding-left-32">
			<view class="flex align-center justify-between">
				<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']"
					class="fu-fs28 text-333 padding-top-32 padding-bottom-32 flex-shrink margin-right-20">
					个性签名
				</view>
				<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']">
					{{form.intro === '' ? '暂无签名' : form.intro}}
				</view>
			</view>
			<view class="flex align-center justify-between">
				<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']"
					class="fu-fs28 text-333 padding-top-32 padding-bottom-32">
					来源
				</view>
				<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']">
					{{formatterSource(form.source)}}
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue"
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue'
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue'
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn
		},
		data() {
			return {
				form: {
					group_count: '', // 群聊数
					intro: '', // 签名
					source: '' // 来源
				}
			}
		},
		onLoad(options) {
			if (options) {
				this.form = {
					group_count: options.group_count, // 群聊数
					intro: options.intro, // 签名
					source: options.source // 来源
				}
			}
		},
		methods: {
			formatterSource(val) {
				// 来源【1 搜索 2群聊 3扫码 4 被添加】
				if (val == 1) {
					return '搜索'
				}
				if (val == 2) {
					return '群聊'
				}
				if (val == 3) {
					return '扫码'
				}
				if (val == 4) {
					return '被添加'
				}
			}

		}
	}
</script>

<style>
	page {
		background: #EFEFEF;
	}

	.sea_ {
		position: relative;
	}

	.sea_::before {
		content: '';
		display: inline-block;
		width: 24rpx;
		height: 24rpx;
		/* background: url($backUrl+'my/search-icon.png') no-repeat; */
		background-size: cover;
		position: absolute;
		top: 24rpx;
		left: 240rpx;
	}
</style>
