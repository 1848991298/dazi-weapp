<template>
	<view class="height-894 radius-16 margin-left-32 margin-right-32 margin-top-92 ">
		<view class="flex align-center padding-top-48 padding-right-48 padding-left-48">
			<!-- 群聊头像合并 -->
			<view class="flex justify-around flex-wrap align-center width-120 height-120 radius-10 margin-right-24  margin-bottom-10" style="background-color: #eee;">
				<image v-for="(item, index) in AList" :key="index" :src="item" mode="aspectFill" style="width:49rpx;height:49rpx;margin-bottom:4rpx;"></image>
			</view>
			<view class="margin-left-15">
				<view class="text-333 fu-fs32">{{ info.name }}</view>
			</view>
		</view>
		<view class="position_" @click="changeInto">加入群聊</view>
	</view>
</template>

<script>
import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
export default {
	components: {
		BenBtn
	},
	data() {
		return {
			info: {},
			group_id: '',
			uid: '',
			AList: []
		};
	},
	onLoad(options) {
		uni.showLoading({
			title: '加载中'
		});
		if (options) {
			this.group_id = options.group_id;
			this.uid = options.uid;
			this.getList();
		}
	},
	methods: {
		async changeInto() {
			uni.showLoading({
				title: '正在申请'
			});
			let { api_token, uid } = this.$store.state.WSURL;
			let form = {
				from: uid,
				api_token,
				group_id: this.group_id,
				source: 2,
				invitation_uid: this.uid
			};
			let res = await this.$api.post(global.apiUrls.intoGetApp, form);
			console.log(res);
			uni.hideLoading();
			if (res.data.code == 1) {
				this.$message.info('已申请加入群聊');
				// // 如果二维码分享来自群管理员 直接入群
				// if(res.data.data.message.length >= 2) {
				// 	// 来自管理员
				// 	// 本地创建群会话
				// 	let keyO = res.data.data.message[1]
				// 	let objs = {
				// 		content: '',
				// 		noread: 0,
				// 		remark: '',
				// 		group_id: keyO.payload.groupProfile.id,
				// 		groupInfo: {...keyO.payload.groupProfile},
				// 		from: '',
				// 		update_time: keyO.time,
				// 		type: 2,
				// 		userInfo: null,
				// 		to: '',
				// 		session_id: `GRP-${keyO.payload.groupProfile.id}`,
				// 		is_top: 0
						
				// 	}
				// 	this.$store.commit('UPDATE_ADD_GROUP_FROM_CODE',objs)
				// }
				setTimeout(() => {
					uni.navigateBack();
				}, 500);
			} else {
				this.$message.info(res.data.msg);
			}
		},
		async getList() {
			let { api_token, uid } = this.$store.state.WSURL;
			let form = {
				from: uid,
				api_token,
				group_id: this.group_id
			};
			let res = await this.$api.post(global.apiUrls.getGroupDs, form);
			console.log(res);
			uni.hideLoading();
			if (res.data.code == 1) {
				this.info = res.data.data;
				let arr = res.data.data.memberLast.slice(0, 4);
				let str = '';
				let strs = arr
					.map(i => {
						return i.avatar;
					})
					.toString();
				this.AList = strs.split(',');
			}
		}
	}
};
</script>

<style>
page {
	background-color: #fff;
}
.position_ {
	position: fixed;
	bottom: 100rpx;
	width: 306rpx;
	left: calc(50% - 153rpx);
	text-align: center;
	background-color: #58BE6B;
	color: #fff;
	border-radius: 6rpx;
	height: 70rpx;
	font-size: 32rpx;
	line-height: 70rpx;
}
</style>
