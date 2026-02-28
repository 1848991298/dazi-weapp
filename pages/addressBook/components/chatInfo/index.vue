<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="text-333 fu-fs28 text-weight-400">聊天信息</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24" :style="{ paddingTop: 90 + StatusBar + 'rpx' }"></view>
		<view class="height-28 bg-ef"></view>
		<view class="padding-right-32 padding-left-32 bg-white">
			<view class="flex align-center justify-between">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32">置顶聊天</view>
				<view class="flex align-center"><u-switch v-model="value" @change="changeSwitch"
						activeColor="#5ac725"></u-switch></view>
			</view>
		</view>
		<view class="padding-right-32 padding-left-32 bg-white">
			<view class="flex align-center justify-between">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32">免打扰</view>
				<view class="flex align-center"><u-switch v-model="valueMian" @change="changeSwitchMian"
						activeColor="#5ac725"></u-switch></view>
			</view>
		</view>
		<view class="margin-top-13 bg-white padding-right-32 padding-left-32">
			<view class="flex align-center justify-between border-bottom" @click="toDetail">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32">查找聊天记录</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
			<view class="flex align-center justify-between border-bottom" @click="del">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32">清除聊天记录</view>
			</view>
			<view class="flex align-center justify-between " @click="showConfigTou = true">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32">投诉</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
		</view>
		<!-- 清空 -->
		<u-modal :closeOnClickOverlay="true" :show="showDel" title="清空聊天记录" content="" :showCancelButton="true"
			confirmColor="#58BE6B" @cancel="showDel = false" @confirm="confirm" @close="showDel = false">
			<view style="text-align: center;">一旦清除将无法恢复,确认删除吗</view>
		</u-modal>
		<!-- 投诉 -->
		<u-popup :show="showConfigTou" :round="10" mode="bottom" @close="showConfigTou = false" :closeable="true">
			<view>
				<view class="height-100 bg-white line-height-100 border-bottom text-333 fu-fs36 text-weight-500"
					style="text-align: center;">投诉</view>
				<view class="padding-right-24 padding-left-24">
					<view class="text-999 fu-fs28 margin-top-24 margin-bottom-24">请选择投诉原因：</view>
					<view v-for="(item, index) in typeList" :key="index"
						class="flex align-center justify-between margin-bottom-24">
						<view class="">{{ item.name }}</view>
						<image @click="checkConfig(false, index)" v-if="item.isCheck"
							:src="BASE_STATIC_URL + 'checked.png'" class="width-30 height-30"></image>
						<image @click="checkConfig(true, index)" v-else :src="BASE_STATIC_URL + 'checkno.png'"
							class="width-30 height-30"></image>
					</view>
				</view>

				<view class="width-214 margin-bottom-24" style="margin: 0 auto;">
					<BenBtn @change="changeEnter" :disabled="checkComm <= 0" title="确定" />
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn
		},
		data() {
			return {
				valueMian: false,
				showDel: false,
				showConfigTou: false,
				value: false,
				sessionId: '',
				isTop: 0,
				typeList: [],
				to: '',
				idList: [],
				userIds: ''
			};
		},
		onLoad(options) {
			if (options) {
				this.isTop = options.isTop;
				this.sessionId = options.session_id;
				this.to = options.to;
				let arrs = this.$store.state.sessionUserList;
				this.userIds = options.user_id
				console.log(arrs);
				let reals = arrs.filter(i => {
					return i.to == options.to;
				});
				this.value = reals[0].is_top == 1 ? true : false;
				this.getMessageStop()
			}
			this.gettypes();
		},
		computed: {
			checkComm() {
				let arr = this.typeList.filter(i => {
					return i.isCheck;
				});
				return arr.length;
			}
		},
		methods: {
			async getMessageStop() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					api_token,
					from: uid,
				}
				const res = await this.$api.post(global.apiUrls.getMessageStopConfig, data)
				console.log(res);
				this.$store.commit('SET_USER_STOP', res.data.data);
				this.idList = res.data.data.chat_from_id
				if (res.data.data.chat_from_id.indexOf(this.userIds) !== -1) {
					this.valueMian = true
				} else {
					this.valueMian = false
				}

			},
			async changeSwitchMian() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					api_token,
					from: uid,
					type: 1,
					to: this.to,
					status: this.valueMian ? 1 : 2
				};
				console.log(data);
				const res = await this.$api.post(global.apiUrls.setMessageStop, data);
				console.log(res);
				if (res.data.code === '1') {
					this.$message.info('设置成功');
					this.getMessageStop()
				} else {
					this.$message.info(res.data.msg);
				}
			},
			async changeEnter() {
				let arr = this.typeList.filter(i => {
					return i.isCheck;
				});
				let real = arr.map(i => i.name).toString();
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					to: this.to,
					session_type: 1,
					type: real
				};
				let res = await this.$api.post(global.apiUrls.upTou, data);
				console.log(res);
				if (res.data.code === '1') {
					this.showConfigTou = false;
					this.typeList.map(i => {
						i.isCheck = false;
					});
					this.$message.info('投诉成功！');
				} else {
					this.$message.info(res.data.msg);
				}
			},
			checkConfig(flag, index) {
				this.typeList[index].isCheck = flag;
			},
			async gettypes() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.getTouTypes, data);
				console.log(res);
				let arr = [];
				res.data.data.types.map(i => {
					arr.push({
						name: i,
						isCheck: false
					});
				});
				this.typeList = arr;
			},
			// 查看聊天记录
			toDetail() {
				uni.navigateTo({
					url: `/pages/addressBook/components/searchMessageHL/index?sessionId=${this.sessionId}`
				});
			},
			// 删除确认
			async confirm() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					session_id: this.sessionId,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.clearUserMessage, form);
				console.log(res);
				this.showDel = false;
				if (res.data.code == 1) {
					this.$message.info('已清空聊天记录');
					this.$store.commit('CLEAR_MESSAHE_USER', this.to);
				} else {
					this.$message.info(res.data.msg);
				}
			},

			// 删除开启
			del() {
				this.showDel = true;
			},
			// 是否置顶
			changeSwitch(val) {
				console.log(val);
				this.changeIndex0(val);
			},
			// 置顶/取消置顶
			async changeIndex0(val) {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					session_id: this.sessionId,
					api_token,
					is_top: val ? 1 : 0
				};
				let res = await this.$api.post(global.apiUrls.topSessionList, form);
				console.log(res);
				if (res.data.code === '1') {
					this.$store.dispatch('setMySessionLsit', this.$store.state.WSURL);
				}
			},
			//
			toRemark() {
				uni.navigateTo({
					url: '/pages/addressBook/components/setRemark/index'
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
</style>
