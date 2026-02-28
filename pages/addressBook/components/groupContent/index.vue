<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class=""><text class="cuIcon-back" @click="back_"></text></view>
					<view>群公告</view>
					<view class="text-333 fu-fs28 text-weight-400" @click="toAdd"></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24 padding-right-32 padding-left-32"
			:style="{ paddingTop: 106 + StatusBar + 'rpx' }"></view>
		<view class="padding-right-32 padding-left-32 flex align-center" v-if="objInfo">
			<image :src="objInfo.avatar" class="width-100 height-100 radius-10" mode="aspectFill"></image>
			<view class="margin-left-16">
				<view class="fu-fs28 text-333 text-weight-500"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']">
					{{objInfo.remark === '' ? objInfo.nickname : objInfo.remark}}
				</view>
				<view class="text-999 fu-fs24 margin-top-8"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']">
					{{bts(objInfo.time)}}</view>
			</view>
		</view>
		<view class="margin-top-32 text-333 fu-fs28 padding-left-32 padding-right-32"
			:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']">
			{{content === '' ? '暂无公告' : content}}
		</view>
		<view v-if="Number(userRole) > 1"
			:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' :'fu-fs40']"
			class="gbtns_ height-80 width-370 radius-16 text-333 fu-fs32 position-absolute  line-height-80"
			style="background-color: #eee;" @click="edit">编辑公告</view>
		<view v-else class="gbtns_ height-80 width-370 fu-fs24 text-999 position-absolute">
			群公告仅管理员可编辑
		</view>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
	import {
		parseTime
	} from '@/common/utils/utils.js'
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn
		},
		data() {
			return {
				content: '',
				groupId: '',
				objInfo: {}
			};
		},
		onLoad(options) {
			if (options) {
				this.content = options.content
				this.groupId = options.id
				this.userRole = options.userRole
				let obj = uni.getStorageSync('local_intor')
				this.objInfo = obj
			}
			uni.$on('updateGroup', (val) => {
				this.content = val
			})
		},
		methods: {
			bts(a) {
				return parseTime(a)
			},
			edit() {
				uni.navigateTo({
					url: `/pages/addressBook/components/editGroupContent/index?content=${this.content}&id=${this.groupId}`
				});
			}
		}
	};
</script>

<style>
	.gbtns_ {
		left: calc(50% - 185rpx);
		bottom: 40rpx;
		text-align: center;
	}
</style>