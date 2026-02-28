<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#f2f2f2">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view>系统消息</view>
					<view></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40"></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24" :style="{ paddingTop: 92 + StatusBar + 'rpx', background: '#f2f2f2' }"></view>
		<view class="flex flex-column align-center ">
			<BenEmpty v-if="list.length <= 0"></BenEmpty>
			<view class="boxs" v-for="(item, index) in list" :key="index">
				<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']">
					{{ item.title }}
				</view>
				<view class="flex margin-top-20 margin-bottom-20">
					<view style="color: #999;"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs44']"
						class="flex-shrink">内容：</view>
					<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs44']">
						{{ item.content }}
					</view>
				</view>
				<view class="flex ">
					<view style="color: #999;"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs44']"
						class="flex-shrink">时间：</view>
					<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs44']">
						{{ timesT(new Date().getTime()) }}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import BenEmpty from '@/pages/addressBook/useComponents/ben-empty/ben-empty.vue';
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
	import {
		parseTime
	} from '@/common/utils/utils.js';
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn,
			BenEmpty
		},
		data() {
			return {
				list: []
			};
		},
		onLoad(options) {
			uni.showLoading({
				title: '加载中...',
			})
			this.getList();
		},
		methods: {
			async getList() {
				let res = await this.$api.post(global.apiUrls.getSysM);
				uni.hideLoading()
				console.log(res);
				this.list = res.data.data.data;
			},
			timesT(val) {
				return parseTime(val);
			}
		}
	};
</script>

<style>
	page {
		background-color: #f2f2f2 !important;
	}

	.boxs {
		background-color: #fff;
		border-radius: 12rpx;
		padding: 20rpx;
		width: 600rpx;
		margin: 30rpx 0;
	}

	.ps {
		position: fixed;
		bottom: 120rpx;
		left: calc(50% - 100rpx);
	}

	.texts {
		width: 100%;
		text-align: center;
		position: fixed;
		bottom: 60rpx;
		color: #999;
		font-size: 28rpx;
	}

	.icons_ {
		position: relative;
	}

	.icons_::before {
		content: '';
		display: inline-block;
		width: 48rpx;
		height: 48rpx;
		background: url($backUrl+'gs_.png') no-repeat;
		background-size: cover;
		position: absolute;
		top: 24rpx;
		left: 0rpx;
	}
</style>
