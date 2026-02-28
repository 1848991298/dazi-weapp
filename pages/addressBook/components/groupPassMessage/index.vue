<template>
	<view class="flex flex-column justify-between " style="height: 100vh;">
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view @click="back_" class="width-100">取消</view>
					<view class="width-100" style="text-align: center;">群发</view>
					<view class="width-100"></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24" :style="{ paddingTop: 96 + StatusBar + 'rpx' }"></view>
		<view style="flex: 1;overflow: auto;" class="padding-right-32 padding-left-32 padding-bottom-32 padding-top-100" @click.stop="changeOut">
			<!-- 选择人 -->
			<view class="width-686 height-472  radius-16 bg-black margin-bottom-30 padding-top-32 padding-bottom-32" style="overflow: auto;">
				<view class="text-white fu-fs24 margin-bottom-24 padding-left-17">已选{{ list.length }}人</view>
				<view class="flex align-center flex-wrap">
					<view v-for="(item, index) in list" :key="index" class="flex flex-column align-center margin-bottom-16 margin-right-20 margin-left-17">
						<image :src="item.avatar" class="width-100 height-100 radius-10 margin-bottom-10" mode="aspectFill"></image>
						<view class="text-white fu-fs24 cuts">{{ item.remark !== '' ? item.remark : item.nickname }}</view>
					</view>
				</view>
			</view>
		</view>
		<BenChatInput @changeFocus="changeFocus" :info="{ isDel: false }" @changePhoto="changePhoto" group="mes" ref="inputs" @confirm="confirm" />
	</view>
</template>

<script>
import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
import BenChatInput from '@/pages/addressBook/useComponents/ben-chatInput/index.vue';
import BenChatList from '@/components/ben-chatList/index.vue';
import { LOGIN_PAGE_URL } from '../../../../common/config';
import { UPLOAD_IMAGE_URL } from '@/common/config.js';
export default {
	components: {
		BenNavigation,
		BenChatBox,
		BenBtn,
		BenChatInput,
		BenChatList
	},
	data() {
		return {
			list: [],
			index: 0,
			UPLOAD_IMAGE_URL
		};
	},
	onLoad(options) {
		let obj = uni.getStorageSync('groupMessage');
		console.log(obj);
		this.list = obj;
	},
	methods: {
		changeFocus() {
			this.$refs.inputs.CLOSE();
		},
		// 选中图片回调
		async changePhoto(val) {
			console.log(val);
			let that = this;
			console.log(this.list);
			uni.showLoading({
				title: '正在群发信息',
				mask: true
			});
			// this.list.map(i => {
			// 	that.sendPhotoMessage(i.uid, val);
			// });
			let arr = [];
			val.map(i => {
				uni.uploadFile({
					url: that.UPLOAD_IMAGE_URL, //仅为示例，非真实的接口地址
					filePath: i,
					name: 'file',
					formData: {
						user: 'test'
					},
					success: uploadFileRes => {
						let datas = JSON.parse(uploadFileRes.data);
						// 创建图片信息
						arr.push(datas.data);
						if (arr.length >= val.length) {
							console.log(arr);
							let index = 0;
							that.list.map(j => {
								if (j) {
									index++;
									arr.map(k => {
										console.log(k);
										that.sendPhotoMessage(j.uid, k);
									});
								}
								if (index >= that.list.length) {
									uni.hideLoading();
									// 清空输入框文字
									this.$refs.inputs.clearInput();
									uni.switchTab({
										url: '/pages/addressBook/index'
									});
								}
							});
							// 后端有发送延迟，前端做队列处理 保证对方收到全部图片消息
							// let a = 0
							// that.timer = setInterval(() => {
							// 	if(a > arr.length -1) {
							// 		clearInterval(that.timer)
							// 		return
							// 	}
							// 	that.createPhotoMessage(arr[a]);
							// 	a ++
							// }, 300)
						}
						// that.createPhotoMessage(datas.data);
					},
					fail: error => {
						console.log(error);
					}
				});
			});
		},
		// 发送图片消息
		async sendPhotoMessage(id, val) {
			// 创建图片信息
			let { api_token, uid } = this.$store.state.WSURL;
			let form = {
				from: uid,
				to: id,
				type: 1,
				image_id: Number(val[0].id),
				api_token
			};
			let res = await this.$api.post(global.apiUrls.createImageMessage, form);
			console.log(res);
			if (res.data.code === '1') {
				// 记录我发送的图片消息
				let obj = {
					to: id,
					list: [res.data.data]
				};
				this.$store.commit('UPDATE_MESSAGE_LIST', obj);
				// this.index++;
				// if (this.index >= this.list.length) {
				// 	uni.hideLoading();
				// 	// 清空输入框文字
				// 	this.$refs.inputs.clearInput();
				// 	uni.switchTab({
				// 		url: '/pages/addressBook/index'
				// 	});
				// }
			}
		},
		// 发送信息
		async confirm(val) {
			let that = this;
			uni.showLoading({
				title: '正在群发信息',
				mask: true
			});
			this.list.map(i => {
				that.sendMessage(i.uid, val);
			});
		},
		// 发送
		async sendMessage(uid, val) {
			let data = uni.getStorageSync('wsInfo', data);
			let form = {
				from: data.uid,
				to: uid,
				type: 1,
				text: val,
				api_token: data.api_token
			};
			let res = await this.$api.post(global.apiUrls.createTextMessage, form);
			console.log(res);
			if (res.data.code === '1') {
				// 记录我发送的消息
				let obj = {
					to: uid,
					list: [res.data.data]
				};
				this.$store.commit('UPDATE_MESSAGE_LIST', obj);
				this.index++;
				if (this.index >= this.list.length) {
					uni.hideLoading();
					// 清空输入框文字
					this.$refs.inputs.clearInput();
					uni.switchTab({
						url: '/pages/addressBook/index'
					});
				}
			}
		},
		changeOut() {
			this.$refs.inputs.CLOSE();
		},
		// 更多
		toInfos() {
			if (this.type_ === 'one') {
				uni.navigateTo({
					url: '/pages/addressBook/components/chatInfo/index'
				});
			} else {
				// 群聊
				uni.navigateTo({
					url: '/pages/addressBook/components/chatGroupInfo/index'
				});
			}
		},
		open() {},
		toRemark() {
			uni.navigateTo({
				url: '/pages/addressBook/components/setRemark/index'
			});
		},
		// 更多信息
		moreInfo() {
			uni.navigateTo({
				url: '/pages/addressBook/components/moreInfo/index'
			});
		}
	}
};
</script>

<style>
page {
	background: #efefef;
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
.cuts {
	width: 100rpx;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	text-align: center;
}
</style>
