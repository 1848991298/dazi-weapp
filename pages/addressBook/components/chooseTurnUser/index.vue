<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view @click="back_" class="text-bf fu-fs32 text-weight-500 width-90">取消</view>
					<view class="text-333 fu-fs36 text-weight-500">转发</view>
					<view class="width-90"></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class="height-100 bg-white padding-right-32 padding-left-32">
				<input v-model="keywords" @input="search"
					class="icons_ height-100 bg-white line-height-100 padding-left-52 text-333 fu-fs32 border-bottom"
					type="text" />
			</view>
		</view>
		<view class="padding-bottom-100 padding-right-32 padding-left-32">
			<BenChatBox v-for="(item, index) in list" :key="index"
				:path="item.uid ? item.avatar : item.thumb.split('?').length > 1 ? item.thumb : ''"
				:pathList="item.uid ? [] : item.thumb.split('?').length <= 1 ? item.thumb.split(',').slice(0, 4) : []"
				:title="!item.uid ? item.name : item.remark == '' ? item.nickname : item.remark" :showNum="false"
				:isChat="false" :showNoChatNum="false" :disabled="true" @change="changeTurn(item)" />
		</view>
		<!-- 转发确认 -->
		<u-modal :closeOnClickOverlay="true" :show="showDel" title="转发消息" content="" :showCancelButton="true"
			confirmColor="#58BE6B" @cancel="showDel = false" @confirm="confirm" @close="showDel = false">
			<view>
				<!-- <view class="text-333 fu-fs28" style="text-align: center;"></view> -->
			</view>
		</u-modal>
	</view>
</template>

<script>
	// import IMGS from '@/static/imgs.png';
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn,
		},
		data() {
			return {
				showDel: false,
				keywords: '',
				itemArr: [],
				userList: [], // 用户列表
				indexList: [],
				itemArrCopy: [],
				indexListCopy: [],
				// IMGS,
				list: [],
				listCopy: [],
				gList: [],
				uList: [],
				info: {},
				msgId: '',
				collect_id: '',
				type: '', // 消息类型
				isPassMessgae: true,
				roleUser: 1,
				noSay: 0,
				uid: '',
				from_session_type: 1,
				isList: ''
			};
		},
		computed: {
			wsObj() {
				return this.$store.state.WSURL
			}
		},
		onLoad(options) {
			this.getListG();
			this.getVconfig()
			if (options) {
				this.msgId = options.msgId
				this.collect_id = options.collect_id
				this.type = options.type
				this.from_session_type = options.group == 'one' ? 1 : 2
			}
		},
		onHide() {
			uni.removeStorageSync('local_turnInfo')
			uni.removeStorageSync('local_turnInfo_list')
		},
		methods: {
			async getGroupInfo(id) {
				let {
					api_token,
					uid,
					user_info
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: id
				};
				let res = await this.$api.post(global.apiUrls.getGroupInfo, data);
				console.log(res);
				if (res.data.code === '1') {
					uni.hideLoading()
					this.noSay = res.data.data.is_shutup
					this.roleUser = res.data.data.role
				}
			},
			async getVconfig() {
				const res = await this.$api.post(global.apiUrls.getConfigC)
				console.log(res);
				if (res.data.code == 1) {
					this.$store.state.WSURL.config.group_image_open = res.data.data.group_image_open
					this.$store.state.WSURL.config.group_message_time = res.data.data.group_message_time
					this.$store.state.WSURL.config.group_text_size = res.data.data.group_text_size
					this.$store.state.WSURL.config.group_url_open = res.data.data.group_url_open
					this.$store.state.WSURL.config.group_video_open = res.data.data.group_video_open
					this.$store.state.WSURL.config.group_audio_open = res.data.data.group_audio_open
				}

			},
			changeTurn(val) {
				console.log(val)
				this.info = val
				if (!val.uid) {
					this.uid = ''
					uni.showLoading({
						title: '加载中',
					})
					this.getGroupInfo(val.id)
				} else {
					this.uid = val.uid
				}
				this.showDel = true
			},
			async confirm() {
				uni.showLoading({
					title: '正在转发'
				})
				if (this.uid == '' && this.roleUser < 2) {
					if (this.noSay && this.roleUser < 3) {
						return this.$message.info('该群管理员已开启禁言')
					}
					if (this.type == 4 && !this.$store.state.WSURL.config.group_video_open) {
						return uni.showToast({
							title: '已禁止发送视频',
							icon: 'none'
						})
					}
					if (this.type == 2 && !this.$store.state.WSURL.config.group_image_open) {
						return uni.showToast({
							title: '已禁止发送图片',
							icon: 'none'
						})
					}
					if (this.type == 1 && !this.$store.state.WSURL.config.group_url_open) {
						let txt = uni.getStorageSync('local_turnInfo').text
						let txtReg = /^(f|ht){1}(tp|tps):\/\/([\w-]+\.)+[\w-]+(\/[\w- ./?%&=]*)?/g
						if (txtReg.test(txt)) {
							return this.$message.info('已禁止发送带有链接的消息')
						}
					}
					if (this.type == 1) {
						let txt = uni.getStorageSync('local_turnInfo').text
						if (txt.length > this.$store.state.WSURL.config.group_text_size) {
							this.$message.info('超出文字上限')
							return
						}
					}
					if (!this.$store.state.messagePath) return uni.showToast({
						title: '太快啦！稍等一会～',
						icon: 'none'
					})
				}

				let {
					uid,
					api_token
				} = this.$store.state.WSURL
				let form = {
					from: uid,
					api_token,
					type: this.info.uid ? 1 : 2,
					to: this.info.uid ? this.info.uid : '',
					group_id: this.info.uid ? '' : this.info.id,
					msgid: this.msgId,
					collect_id: this.collect_id ? this.collect_id : '',
					from_session_type: this.from_session_type
				}
				let res = await this.$api.post(global.apiUrls.zhuanMessage, form);
				console.log(res)
				if (res.data.code == 1) {
					uni.hideLoading()
					uni.showToast({
						title: '已转发',
						icon: 'success'
					})
					if (this.info.uid) {
						// 记录我发送的消息
						let obj = {
							to: this.info.uid,
							list: res.data.data,
							next_msgid: 'reset'
						};
						this.$store.commit('UPDATE_MESSAGE_LIST', obj);
					} else {
						// 记录我发送的消息
						let obj = {
							groupId: this.info.id,
							list: res.data.data,
							next_msgid: 'reset'
						};
						this.$store.commit('UPDATE_GROUP_MESSAGE_LIST', obj);
						if (!this.info.uid && this.roleUser < 2) {
							this.$store.dispatch('setTimeoutMessages')
						}
					}
					setTimeout(() => {
						uni.navigateBack()
					}, 500)
				} else {
					this.$message.info(res.data.msg)
				}

			},
			async getListG() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.myGroupList, form);
				let dataList = this.$store.state.myFriendsList;
				this.gList = res.data.data.data;
				this.uList = dataList;
				this.list = [...res.data.data.data, ...dataList];
				this.listCopy = [...res.data.data.data, ...dataList];
				console.log(this.list);
			},

			// 选中好友
			checkConfig(flag, val) {
				console.log(val);
				this.itemArr.map(i => {
					i.map(u => {
						console.log(u);
						if (val.uid === u.uid) {
							u.isCkeck = !u.isCkeck;
						}
					});
				});
			},
			next() {
				let arr = [];
				this.itemArr.map(i => {
					i.map(u => {
						if (u.isCkeck) {
							arr.push(u);
						}
					});
				});
				console.log(arr);
				uni.setStorageSync('groupMessage', arr);
				uni.navigateTo({
					url: '/pages/addressBook/components/groupPassMessage/index'
				});
			},

			change(val, index) {
				let flag = val.check;
				this.list[index].check = !flag;
			},
			enter() {
				console.log(this.list);
			},
			search(val) {
				if (this.keywords === '') {
					// 重置
					this.list = this.listCopy;
					return;
				}
				// 处理搜索的数据格式
				let arr1 = this.gList.filter(i => {
					return i.name.indexOf(this.keywords) !== -1;
				});
				let arr2 = this.uList.filter(i => {
					return i.nickname.indexOf(this.keywords) !== -1 || i.remark.indexOf(this.keywords) !== -1;
				});

				this.list = [...arr1, ...arr2];
			}
		}
	};
</script>

<style>
	.icons_ {
		position: relative;
	}

	.p_ {
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 6001;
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