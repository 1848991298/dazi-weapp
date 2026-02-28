<template>
	<view class="flex flex-column justify-between " style="height: 100vh;" @click.passive="changeOut_">
		<fuMask zIndex="400" :show="getShowRed" @click="closeMask" />
		<!-- <BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="backs_"></text></view>
					<view class="chatT">{{ getPageTitle }}</view>
					<view class="text-333 fu-fs28 text-weight-500 fu-fs36" @click="toInfos">···</view>
				</view>
			</template>
		</BenNavigation> -->
		<fu-custom :isBack="true" bgColor="bg-white" class="header" :isBottom="true">
			<block slot="content">
				<view class="flex align-center justify-center">
					<view class="chatT">
						{{getPageTitle}}
					</view>
				</view>
			</block>
			<block slot="right">
				<view class="text-333 fu-fs28 text-weight-500 fu-fs36" @click="toInfos">···</view>
			</block>
		</fu-custom>
		<!-- <view class=" padding-bottom-24" :style="{ paddingTop: 96 + StatusBar + 'rpx' }"></view> -->
		<view v-if="showChecked"
			class="flex align-center justify-between padding-bottom-24 padding-top-24 padding-lr-32">
			<BenBtn @change="cancelALlC" background="#f8f8f8" color="#333" title=" 取消" />
			<BenBtn @change="changeZhuanAlls" title="逐条转发" />
		</view>
		<scroll-view @scrolltoupper="scrolltoupper" :scroll-y="true" style="flex: 1;overflow: auto;"
			:scroll-top="scrollTopNum">
			<view style="flex: 1;"
				class="padding-right-32 padding-bottom-24 padding-left-32 padding-bottom-46 chatBoxs margin-top-40"
				@click.passive="changeOut">
				<u-loadmore v-if="showLoadings" status="loading" loadingText="" marginBottom="20" />
				<BenChatList v-for="(item, index) in getChatList" :groupId="groupId" :showChecked="showChecked"
					:username="item.from_user.nickname" :userImg="item.from_user.avatar" :key="index" :useIndex="index"
					:content="item.type === 1 ? item.payload.text : item.payload.url"
					:me="item.from == $store.state.WSURL.uid ? 1 : 0" :types="item.type" :info="item"
					:userRole="userRole" :timeOut="timeOut" ref="lists" @removeMessage="removeMessage"
					@changeUseIndex="changeUseIndex" @likeMessage="likeMessage" @getBao.passive="getBao"
					@changeOtherInfo="changeOtherInfo" @changBos="changBos" @zhuanMessage="zhuanMessage"
					@updateMessage="updateMessage" @chooseALlMessage="chooseALlMessage"
					@changeCheckItem="changeCheckItem" />
			</view>
		</scroll-view>
		<BenChatInput :showChecked="showChecked" :isAudio="wsObj.config.group_audio_open"
			:isPhoto="wsObj.config.group_image_open" :isVideo="wsObj.config.group_video_open"
			:isUrl="wsObj.config.group_url_open" :wordNum="wsObj.config.group_text_size"
			@createdYuYinMessage="createdYuYinMessage" @createdVideoMessage="createdVideoMessage" :info="isJoin"
			:roleUser="roleUser" :disabled="noSay == 1 && roleUser != 3 ? true : false" @toRedBao="toRedBao"
			@changePhoto="changePhoto" @confirm="confirm" @changeFocus="changeFocus" @changeLike="changeLike"
			@closeChoose="closeChoose" @openCallOne="openCallOne" :group="type_ === 'one' ? false : true"
			ref="inputs" />
		<!-- <view v-else class="nog">您已不在群内，无法发言</view> -->
		<!-- 红包 -->
		<view v-if="getShowRed" class="width-500 height-700 redBg">
			<view class="descs">
				<view class="flex align-center text-weight-500 justify-center" style="color: #DFC38E;">
					<image :src="redInfo.from_user.avatar" class="width-50 height-50 margin-right-10"
						style="border-radius: 12rpx;" mode="aspectFill"></image>
					<view>{{ redInfo.from_user.nickname }} 发出的红包</view>
				</view>
				<view class="fu-fs36 margin-top-20" style="color: #DFC38E;">{{ redInfo.payload.description }}</view>
			</view>
			<view class="qbg" @click.stop="quickGet">抢</view>
			<view class="lin" @click="lookQuick">查看领取详情 ></view>
			<!-- 红包过度线 -->
			<view class="lines1"></view>
		</view>
		<fu-popup mode="center" v-model="showUpdate">
			<view class="bg-white padding-lr-32 padding-tb-32 radius-16">
				<view class=" margin-bottom-24 fu-fs28 text-333">
					编辑消息
				</view>
				<!-- <u-input placeholder="1" v-model="textMessage"></u-input> -->
				<u-textarea autoHeight class="width-400" placeholder="消息内容" v-model="textMessage"
					maxlength="500"></u-textarea>
				<view class="flex align-center justify-around margin-top-24">
					<view @click="showUpdate = false" class="bg-f8 padding-lr-24 padding-tb-24 radius-16">
						取消
					</view>
					<view @click="updateMessageReal" class="bg-theme padding-lr-24 padding-tb-24 text-white radius-16">
						确定
					</view>
				</view>
			</view>
		</fu-popup>
		<!-- @提醒 -->
		<fu-popup mode="bottom" v-model="showCallOne">
			<view class="bg-white padding-lr-32  radius-16" style="padding-bottom: 150rpx;padding-top: 32rpx;">
				<view class="flex align-center justify-between">
					<view @click="showCallOne = false" class="bg-f8 padding-lr-24 padding-tb-12 radius-16">
						取消
					</view>
					<view class="fu-fs28 text-333">
						选择要提醒的人
					</view>
					<view v-if="Number(userRole) >= 2" @click="enterCallOne"
						class="bg-theme padding-lr-24 padding-tb-12 text-white radius-16">
						@所有人
					</view>
					<view v-else class="padding-lr-24 padding-tb-12 text-white radius-16">
					</view>
				</view>
				<view style="max-height: 900rpx;overflow: auto;">
					<view class="list flex align-center" v-for="(item1, index1) in groupUserList" :key="index1">
						<!-- <image @click="checkConfig(false, item1)" v-if="item1.isCkeck"
							src="../../../../static/checked.png" class="width-30 height-30"></image>
						<image @click="checkConfig(true, item1)" v-else src="../../../../static/checkno.png"
							class="width-30 height-30"></image> -->
						<view style="flex: 1;">
							<BenChatBox :path="item1.avatar" @change="changeSelectCall(item1)"
								:title="item1.remark === '' ? item1.nickname : item1.remark" :showNum="false"
								:isChat="false" :showNoChatNum="false" :disabled="true" />
						</view>
					</view>
				</view>
			</view>
		</fu-popup>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
  import BenChatInput from '@/pages/addressBook/useComponents/ben-chatInput/index.vue'
	import BenChatList from '@/components/ben-chatList/index.vue';
	import fuMask from '@/components/fu-mask/fu-mask.vue';
	import {
		LOGIN_PAGE_URL
	} from '../../../../common/config';
	import {
		UPLOAD_IMAGE_URL
	} from '@/common/config.js';
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn,
			BenChatInput,
			BenChatList,
			fuMask
		},
		data() {
			return {
				showCallOne: false,
				showChecked: false,
				textMessage: '',
				showUpdate: false,
				timeOut: 120,
				showLoadings: false,
				UPLOAD_IMAGE_URL,
				getShowRed: false,
				scrollTopNum: 0,
				type_: 'one',
				pageTitle: '',
				session_id: '',
				groupId: '',
				chatListUseIndex: 0, // 当前长按选中的信息索引
				redInfo: null,
				showInputConfig: true,
				hasPlay: false,
				innerAudioContext: null, // 播放实例
				listenCopy: '',
				noMove: false,
				userRole: 1,
				noSay: 0,
				roleUser: 1,
				noLook: false,
				isPassMessgae: true,
				useMsgID: '',
				groupUserList: []
			};
		},
		async onUnload() {
			this.$store.commit('UPDATE_SESSION_HAS_READ', this.session_id);
			this.innerAudioContext.stop();
			await this.setMessageHasReads();
		},
		computed: {
			wsObj() {
				return this.$store.state.WSURL
			},
			lookConfig() {
				return this.$store.state.noLookList
			},
			getNosay() {
				return this.$store.state.onSayList
			},
			// 获取聊天记录
			getChatList() {
				let arr = this.$store.state.messageListGroup;
				let real = arr.filter(i => {
					return i.groupId == this.groupId;
				});
				let userList = this.$store.state.myFriendsList
				let remarks = this.$store.state.groupNick.nickList || []
				if (real && real.length > 0) {
					real[0].list.map(i => {
						if (i) {
							// 1 群被备注名称
							let k = remarks.find((value, index, remarks) => {
								return value.uid == i.from_user.uid
							})
							if (k) {
								i.from_user.nickname = k.nickname
							}
							// 2 优先好友备注
							userList.map(k => {
								if (k.uid == i.from && k.remark !== '') {
									i.from_user.nickname = k.remark
								}
							})
						}
					})
				}
				return real && real.length > 0 ? real[0].list : [];
			},

			// 获取标题 群聊名称
			getPageTitle() {
				let arr = this.$store.state.sessionUserList;
				let real = arr.filter(i => {
					return i.group_id == this.groupId;
				});
				return real[0].groupInfo.name || '';
			},
			// 是否在群内
			isJoin() {
				let arr = this.$store.state.sessionUserList;
				let real = arr.filter(i => {
					return i.group_id == this.groupId;
				});
				return real ? real[0] : [];
			}
		},
		watch: {
			lookConfig: function(news) {
				if (news) {
					console.log(news);
					if (news.length > 0 && news.indexOf(this.groupId) !== -1) {
						// 关闭查看成员
						this.noLook = true
					} else {
						// 开启
						this.noLook = false
					}
				}
			},
			getChatList: {
				handler: function(news) {
					if (news) {
						if (this.noMove) {
							return this.noMove = false
						}
						if (!this.$store.state.is_update_check) {
							this.$nextTick(() => {
								this.scrollTop();
							})
						} else {
							this.$store.commit('IS_UPDATE_CHECK', false);
						}
					}
				},
				immediate: true
			},
			getNosay: function(news) {
				if (news) {
					console.log(news);
					if (news.length > 0 && news.indexOf(String(this.groupId)) !== -1) {
						// 开启了禁言
						this.noSay = true
						this.$refs.inputs.show = ''
						this.$refs.inputs.flag_ = false
						this.$refs.inputs.value = ''
					} else {
						this.noSay = false
					}
				}
			}
		},
		async onLoad(options) {
			this.setMessageHasReads();
			this.type_ = options.type;
			this.pageTitle = options.name;
			this.session_id = options.id;
			this.groupId = options.group_id;
			let filterArr = this.$store.state.messageListGroup.filter(i => {
				return i.groupId == options.group_id;
			});
			this.getGroupInfo()
			this.getVconfig()
			this.getAllMembers();
			this.getNick()
			// if (this.$store.state.messageListGroup.length <= 0 || filterArr.length <= 0) {
			// TODO store没有数据，并且没有该聊天对象的数据 拉取一次
			this.getHistortDetail();
			// }
			this.$nextTick(() => {
				this.scrollTop();
			});
		},
		beforeMount() {
			this.innerAudioContext = uni.createInnerAudioContext();
		},

		methods: {
			changeSelectCall(val) {
				let txt = ''
				txt += `@${val.nickname} `
				if (this.$refs.inputs.value.substr(-1) === '@') {
					this.$refs.inputs.value = this.$refs.inputs.value.substring(0, this.$refs.inputs.value.length - 1)
				}
				this.$refs.inputs.value = this.$refs.inputs.value + txt
				this.$refs.inputs.focusText = true
				this.showCallOne = false
			},
			// @所有人
			enterCallOne() {
				let txt = ''
				this.groupUserList.map(i => {
					txt += `@${i.nickname} `
				})
				if (this.$refs.inputs.value.substr(-1) === '@') {
					this.$refs.inputs.value = this.$refs.inputs.value.substring(0, this.$refs.inputs.value.length - 1)
				}
				this.$refs.inputs.value = this.$refs.inputs.value + txt
				this.$refs.inputs.focusText = true
				this.showCallOne = false
			},
			checkConfig(flag, val) {
				this.groupUserList.map(i => {
					if (i.id == val.id) {
						i.isCkeck = flag
					}
				})
			},
			openCallOne() {
				uni.hideKeyboard()
				this.showCallOne = true
			},
			cancelALlC() {
				this.showChecked = false
				let obj = {
					to: this.to,
					msgid: ''
				};
				this.$store.commit('UPDATE_MESSAGE_CHEKC_ALL_GROUP', obj);
			},
			changeCheckItem(val) {
				if (!val.isCheck) {
					let lists = this.getChatList.filter(i => {
						return i.isCheck
					})
					if (lists.length >= 10) {
						return uni.showToast({
							title: '最多选择10条',
							icon: 'none'
						})
					}
				}

				let obj = {
					to: this.to,
					msgid: val.msgid
				};
				this.$store.commit('IS_UPDATE_CHECK', true);
				this.$store.commit('UPDATE_MESSAGE_CHEKC_GROUP', obj);
			},
			chooseALlMessage(val) {
				let obj = {
					to: this.to,
					msgid: val.msgid
				};
				this.$store.commit('UPDATE_MESSAGE_CHEKC_ALL_GROUP', obj);
				this.showChecked = true
			},
			changeZhuanAlls() {
				let uids = this.getChatList.filter(i => i.isCheck)
				if (uids.length <= 0) return
				let uMsgid = uids.map(i =>
					i.msgid).toString()
				uni.showModal({
					title: "提示",
					content: "是否转发选中的消息（语音消息无法转发）",
					success: (res) => {
						if (res.confirm) {
							this.showChecked = false
							uni.setStorageSync('local_turnInfo_list', uids)
							uni.navigateTo({
								url: `/pages/addressBook/components/chooseTurnUser/index?msgId=${uMsgid}&group=${this.type_}`
							})
						}
					}
				})
			},
			async updateMessageReal() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: this.groupId,
					type: '2',
					text: this.textMessage,
					msgid: this.useMsgID
				};
				let res = await this.$api.post(global.apiUrls.updateMessageMy, data);
				console.log(res);
				if (res.data.code == 1) {
					this.getChatList.map(i => {
						if (i.msgid == this.useMsgID) {
							i.payload.text = data.text
						}
					})
					this.showUpdate = false
					this.textMessage = ''
					this.useMsgID = ''
				}
			},
			async updateMessage(val) {
				this.showUpdate = true
				this.textMessage = val.payload.text
				this.useMsgID = val.msgid
			},
			messageTimeout() {
				this.$store.dispatch('setTimeoutMessages')
			},
			async getGroupInfo() {
				let {
					api_token,
					uid,
					user_info
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: this.groupId
				};
				let res = await this.$api.post(global.apiUrls.getGroupInfo, data);
				console.log(res);
				if (res.data.code === '1') {
					this.noSay = res.data.data.is_shutup
					this.noLook = res.data.data.is_show_user == 1 ? false : true
					this.roleUser = res.data.data.role
				}
			},
			changeLike() {
				uni.navigateTo({
					url: `/pages/tab/myCollection/index?isPage=no&group=${this.groupId}`
				});
			},
			zhuanMessage(val) {
				uni.setStorageSync('local_turnInfo', val.payload)
				uni.navigateTo({
					url: `/pages/addressBook/components/chooseTurnUser/index?msgId=${val.msgid}&type=${val.type}&group=${this.type_}`
				})
			},
			async getVconfig() {
				const res = await this.$api.post(global.apiUrls.getConfigC)
				console.log(res);
				if (res.data.code == 1) {
					this.timeOut = res.data.data.revoke_message_time * 60
					this.$store.state.WSURL.config.group_image_open = res.data.data.group_image_open
					this.$store.state.WSURL.config.group_message_time = res.data.data.group_message_time
					this.$store.state.WSURL.config.group_text_size = res.data.data.group_text_size
					this.$store.state.WSURL.config.group_url_open = res.data.data.group_url_open
					this.$store.state.WSURL.config.group_video_open = res.data.data.group_video_open
					this.$store.state.WSURL.config.group_audio_open = res.data.data.group_audio_open
				} else {
					this.timeOut = 120
				}

			},
			// 获取群成员备注
			async getNick() {
				let {
					api_token,
					uid,
					user_info
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: this.groupId
				};
				let res = await this.$api.post(global.apiUrls.getAllNickname, data);
				if (res.data.data.length > 0) {
					let objs = {
						groupId: this.groupId,
						nickList: res.data.data
					}
					this.$store.commit('SET_GROUP_USER_NICK', objs)
				}
			},
			closeChoose() {
				console.log(1);
				this.showChecked = false
			},
			reSetChekc() {
				this.showChecked = false
				let obj = {
					to: this.to,
					msgid: ''
				};
				this.$store.commit('UPDATE_MESSAGE_CHEKC_ALL_GROUP', obj);
			},
			changeFocus() {
				this.scrollTopNum = this.scrollTopNum - 1
				this.$refs.inputs.CLOSE();
				this.reSetChekc()
				this.$nextTick(() => {
					this.scrollTop();
				})
			},
			// 获取全部成员
			async getAllMembers() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: this.groupId
				};
				let res = await this.$api.post(global.apiUrls.getAllmembers, data);
				console.log(res);
				if (res.data.code === '1') {
					this.$store.commit('SET_GROUP_ALLMEMBERS', res.data.data.data);
					let real = res.data.data.data.filter(i => {
						return i.uid == uid;
					});
					let ulist = JSON.parse(JSON.stringify(res.data.data.data))
					ulist.map(i => {
						i.isCkeck = false
					})
					let realulist = ulist.filter(i => {
						return i.uid != this.$store.state.WSURL.uid
					})
					this.groupUserList = realulist
					this.userRole = real[0].role;
				}
			},
			// 语音播放
			changBos(val) {
				console.log(val);
				if (this.listenCopy === val.payload.url) {
					// 同一个语音点击第二次 暂停播放
					this.innerAudioContext.stop();
					let obj = {
						groupId: this.groupId,
						msgid: val.msgid,
						status: false
					};
					this.$store.commit('UPDATE_MESSAGE_AUTO_STATUS_GROUP', obj);
					this.listenCopy = '';
					return;
				}
				if (this.listenCopy != val.payload.url) {
					// 先暂停其他的播放
					this.innerAudioContext.stop();
					// 播放
					this.listenCopy = val.payload.url;
					this.innerAudioContext.autoplay = true;
					this.innerAudioContext.src = val.payload.url;
					let obj = {
						groupId: this.groupId,
						msgid: val.msgid,
						status: true
					};
					this.$store.commit('UPDATE_MESSAGE_AUTO_STATUS_GROUP', obj);
					this.innerAudioContext.onPlay(() => {
						// console.log('开始播放');
					});
					this.innerAudioContext.play();
					let that = this
					this.innerAudioContext.onEnded(() => {
						this.listenCopy = ''
						let obj = {
							groupId: this.groupId,
							msgid: val.msgid,
							status: false
						};
						this.$store.commit('UPDATE_MESSAGE_AUTO_STATUS_GROUP', obj);
					})
				}
			},
			// 创建视频消息
			async createdVideoMessage(val) {
				if (!this.$store.state.messagePath && Number(this.roleUser) < 2) {
					return this.$message.info('太快啦！稍等一会～')
				}
				// if (!this.isPassMessgae && Number(this.roleUser) < 2) {
				// 	return this.$message.info('太快啦！稍等一会～')
				// }
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					group_id: this.groupId,
					type: 2,
					video_id: Number(val),
					api_token
				};
				let res = await this.$api.post(global.apiUrls.createdVideoMessage, data);
				if (res.data.code == 1) {
					console.log(res);
					// 记录我发送的视频
					let obj = {
						groupId: this.groupId,
						list: [res.data.data]
					};
					this.$store.commit('UPDATE_GROUP_MESSAGE_LIST', obj);
					this.messageTimeout()
				} else {
					uni.navigateBack();
					this.$message.info(res.data.msg);
				}
			},
			// 创建语音消息
			async createdYuYinMessage(val) {
				if (!this.$store.state.messagePath && Number(this.roleUser) < 2) {
					return this.$message.info('太快啦！稍等一会～')
				}
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					group_id: this.groupId,
					type: 2,
					audio_id: val,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.createAudioMessage, data);
				if (res.data.code == 1) {
					console.log(res);
					res.data.data.isAuto = false
					// 记录我发送的图片消息
					let obj = {
						groupId: this.groupId,
						list: [res.data.data]
					};
					this.$store.commit('UPDATE_GROUP_MESSAGE_LIST', obj);
					this.messageTimeout()
				} else {
					uni.navigateBack();
					this.$message.info(res.data.msg);
				}
			},
			// 上拉加载更多消息
			async scrolltoupper() {
				this.showLoadings = true;
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					session_id: this.session_id,
					api_token,
					next_msgid: this.getMsgNextId()
				};
				if (data.next_msgid === '') {
					return (this.showLoadings = false);
				}
				if (data.next_msgid === 'reset') {
					// 该类型解释：
					// 群内的操作通知会发送 type=100 的服务端通知，如果本地没有该群的会话，创建关于该会话的群聊记录后造成进去群聊中上拉加载会报错（此时没有next_msgid）
					// 该类型解决此问题。表示该群的聊天记录需要重新获取（群内上屏消息为一次性消息）
					this.showLoadings = false;
					this.getHistortDetail();
					return;
				}
				let res = await this.$api.post(global.apiUrls.getHistoryList, data);
				this.showLoadings = false;
				this.noMove = true
				console.log(res);
				if (res.data.code === '1') {
					res.data.data.messageList.map(i => {
						i.isCheck = false
						if (i.type == 3) {
							// 给语音消息打上播放标识
							i.isAuto = false
						}
					})
					let obj = {
						groupId: this.groupId,
						list: [...res.data.data.messageList.reverse(), ...this.getChatList],
						next_msgid: res.data.data.next_msgid
					};
					this.$store.commit('SET_GROUP_MESSAGE_LIST', obj);
				} else {
					uni.navigateBack();
					this.$message.info(res.data.msg);
				}
			},
			// 获取消息拉去分页
			getMsgNextId() {
				let arr = this.$store.state.messageListGroup;
				let real = arr.filter(i => {
					return i.groupId == this.groupId;
				});
				console.log(real[0])
				return real[0].next_msgid;
			},
			changeOtherInfo(val) {
				if (this.noLook && this.roleUser != 3) return this.$message.info('群主已关闭该功能')
				uni.navigateTo({
					url: `/pages/addressBook/components/chatUserInfo/index?id=${val.from}`
				});
			},
			// 点击抢红包
			async quickGet() {
				console.log('ssss',this.redInfo);
				// 领取红包
				let form = {
					order_sn: this.redInfo.payload.order_sn
				};
				let res = await this.$api.post(global.apiUrls.getRedMoney, form);
				console.log(res);
				this.getShowRed = false;
				if (res.data.code === '1') {
					// 更新我的红包领取状态
					let objs = {
						groupId: this.redInfo.group_id,
						msgid: this.redInfo.msgid // 消息id
					};
					this.$store.commit('UPDATE_GROUP_RED_STATUS', objs);
					uni.setStorageSync('quickGet', this.redInfo);
					uni.navigateTo({
						url: `/pages/addressBook/components/quickBaoList/index?id=${this.redInfo.msgid}`
					});
				} else {
					this.$message.info(res.data.msg);
				}
			},
			// 查看红包领取详情
			lookQuick() {
				uni.setStorageSync('quickGet', this.redInfo);
				uni.navigateTo({
					url: `/pages/addressBook/components/quickBaoList/index?id=${this.redInfo.msgid}`
				});
			},
			closeMask() {
				this.getShowRed = false;
			},
			// 点击红包
			getBao(val) {
				console.log(val)
				this.redInfo = val;
				if (this.redInfo.payload.user_status === 1) {
					// 已领取红包
					uni.setStorageSync('quickGet', this.redInfo);
					uni.navigateTo({
						url: `/pages/addressBook/components/quickBaoList/index?id=${val.msgid}`
					});
					return;
				}
				if (this.redInfo.payload.status === 1) {
					// 红包领完
					uni.setStorageSync('quickGet', this.redInfo);
					uni.navigateTo({
						url: `/pages/addressBook/components/quickBaoList/index?id=${val.msgid}`
					});
					return;
				}
				if (this.redInfo.payload.status === 3) {
					// 红包过期
					uni.setStorageSync('quickGet', this.redInfo);
					uni.navigateTo({
						url: `/pages/addressBook/components/quickBaoList/index?id=${val.msgid}`
					});
					return;
				}
				this.getShowRed = true;
			},
			toRedBao() {
				uni.redirectTo({
					url: `/pages/addressBook/components/packMoney/index?id=${this.groupId}`
				});
			},
			backs_() {
				uni.navigateBack();
			},
			// 收藏消息
			async likeMessage(val) {
				console.log(val);
				let {
					msgid
				} = val;
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					session_type: 2,
					api_token,
					msgid
				};
				let res = await this.$api.post(global.apiUrls.likeMessage, form);
				console.log(res);
				if (res.data.code == 1) {
					this.$message.info('已收藏');
				} else {
					this.$message.info(res.data.msg);
				}
			},
			// 长按回调 先关闭所有打开的，再开启当前的
			changeUseIndex(val) {
				this.chatListUseIndex = val;
				this.$refs.lists.map(i => {
					i.closed();
				});
				this.$refs.lists[this.chatListUseIndex].opened();
			},
			// 消息已读
			async setMessageHasReads() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					session_id: this.session_id,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.setMessageHasRead, form);
				console.log(res);
				// 通知本地做出修改
				this.$store.commit('UPDATE_SESSION_HAS_READ', this.session_id);
			},
			// 消息撤回
			async removeMessage(val) {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				console.log(val);
				let data = {
					from: uid,
					msgid: val.msgid,
					session_type: 2,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.removeMessage, data);
				console.log(res);
				if (res.data.code === '1') {
					// 通知撤回消息
					let obj = {
						groupId: this.groupId,
						msgid: val.msgid
					};
					this.$store.commit('UPDATE_REMOVE_MESSAGE_LIST', obj);
				} else {
					this.$message.info('撤回失败');
				}
			},
			// 选中图片回调
			async changePhoto(val) {
				console.log(val);
				let that = this;
				val.map(i => {
					uni.uploadFile({
						url: that.UPLOAD_IMAGE_URL, //仅为示例，非真实的接口地址
						filePath: i,
						name: 'file',
						formData: {
							user: 'test'
						},
						success: uploadFileRes => {
							console.log(uploadFileRes);
							let datas = JSON.parse(uploadFileRes.data);
							// 创建图片信息
							that.createPhotoMessage(datas.data);
						},
						fail: error => {
							console.log(error);
						}
					});
				});
			},
			// 创建图片消息
			async createPhotoMessage(val) {
				if (!this.$store.state.messagePath && Number(this.roleUser) < 2) {
					return this.$message.info('太快啦！稍等一会～')
				}
				// 创建图片信息
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					group_id: this.groupId,
					type: 2,
					image_id: Number(val[0].id),
					api_token
				};
				let res = await this.$api.post(global.apiUrls.createImageMessage, form);
				console.log(res);
				if (res.data.code === '1') {
					// 记录我发送的图片消息
					let obj = {
						groupId: this.groupId,
						list: [res.data.data]
					};
					this.$store.commit('UPDATE_GROUP_MESSAGE_LIST', obj);
					this.messageTimeout()
					// this.$nextTick(() => {
					// 	this.scrollTop();
					// });
				} else {
					uni.navigateBack();
					this.$message.info(res.data.msg);
				}
			},
			// 获取会话详情
			async getHistortDetail() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					session_id: this.session_id,
					api_token
				};
				console.log(data);
				let res = await this.$api.post(global.apiUrls.getHistoryList, data);
				console.log(res);
				if (res.data.code === '1') {
					res.data.data.messageList.map(i => {
						i.isCheck = false
						if (i.type == 3) {
							// 给语音消息打上播放标识
							i.isAuto = false
						}
					})
					let obj = {
						groupId: this.groupId,
						list: res.data.data.messageList.reverse(),
						next_msgid: res.data.data.next_msgid
					};
					this.$store.commit('SET_GROUP_MESSAGE_LIST', obj);
					this.$nextTick(() => {
						this.scrollTop();
					});
				}
			},
			// 发送信息
			async confirm(val) {
				if (val.trim() == '') {
					return this.$message.info('无法发送空白消息')
				}
				if (!this.$store.state.messagePath && Number(this.roleUser) < 2) {
					return this.$message.info('太快啦！稍等一会～')
				}
				let data = uni.getStorageSync('wsInfo', data);
				// 是否有@存在
				// let atlist = this.groupUserList.filter(i => {
				// 	return i.isCkeck
				// })
				let atUlist = []
				this.groupUserList.map(i => {
					// 文本中包含@xxx,并且不重复
					if (val.indexOf(`@${i.nickname} `) != -1 && atUlist.indexOf(i.uid) == -1) {
						atUlist.push(i.uid)
					}
				})
				let form = {
					from: data.uid,
					group_id: this.groupId,
					type: 2,
					text: val,
					api_token: data.api_token,
					at_user_list: atUlist.length > 0 ? atUlist.map(i => i).toString() : '' // @提醒人
				};
				let res = await this.$api.post(global.apiUrls.createTextMessage, form);
				console.log(res);
				if (res.data.code === '1') {
					// 清空输入框文字
					this.$refs.inputs.clearInput();
					// 记录我发送的消息
					let obj = {
						groupId: this.groupId,
						list: [res.data.data]
					};
					this.$store.commit('UPDATE_GROUP_MESSAGE_LIST', obj);
					this.messageTimeout()
				} else {
					uni.navigateBack();
					this.$message.info(res.data.msg);
				}
			},
			// 自动滚动最新信息位置
			scrollTop() {
				console.log(this.scrollTopNum)
				let that = this;
				const query = uni.createSelectorQuery().in(this);
				query
					.select('.chatBoxs')
					.boundingClientRect(data => {
						console.log(data.height)
						that.scrollTopNum = data.height;
					})
					.exec();
			},

			changeOut() {
				this.$refs.inputs.CLOSE();
				this.$refs.lists[this.chatListUseIndex].closed();
			},
			changeOut_() {
				if (!this.$refs.lists || this.$refs.lists.length <= 0) return;
				this.$refs.lists[this.chatListUseIndex].closed();
			},
			// 更多
			toInfos() {
				if (this.isJoin.isDel === true) return;
				uni.navigateTo({
					url: `/pages/addressBook/components/chatGroupInfo/index?id=${this.groupId}`
				});
			}
		}
	};
</script>

<style>
	page {
		background: #efefef;
	}

	.descs {
		width: 100%;
		position: absolute;
		z-index: 1100;
		text-align: center;
		top: 60rpx;
	}

	.redBg {
		background: #d84f42;
		position: relative;
		position: absolute;
		top: calc(50% - 350rpx);
		left: calc(50% - 250rpx);
		border-radius: 12rpx;
	}

	.lines1 {
		width: 500rpx;
		height: 500rpx;
		position: absolute;
		bottom: 160rpx;
		z-index: 10;
		border-bottom: 1px solid #d84f42;
		box-shadow: 0px 0.5px 0px #333;
		border-radius: 50%;
		background: #d84f42;
	}

	.lin {
		width: 260rpx;
		color: #dfc38e;
		position: absolute;
		bottom: 40rpx;
		text-align: center;
		left: calc(50% - 130rpx);
		z-index: 3000;
	}

	.qbg {
		width: 140rpx;
		height: 140rpx;
		border-radius: 50%;
		background: #dfc38e;
		font-size: 50rpx;
		font-weight: 500;
		color: #191919;
		text-align: center;
		line-height: 140rpx;
		position: absolute;
		bottom: 100rpx;
		left: calc(50% - 70rpx);
		overflow: hidden;
		z-index: 1000;
	}

	.bgRed {
		width: 488rpx;
		height: 680rpx;
		background: url($url + '') no-repeat;
		background-color: rgba(255, 255, 255, 0);
		background-size: contain;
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

	.chatT {
		width: 400rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		text-align: center;
	}

	.nog {
		font-size: 28rpx;
		color: #999;
		text-align: center;
		height: 100rpx;
		background-color: #ccc;
		border-radius: 12rpx 12rpx 0 0;
		line-height: 100rpx;
	}
</style>
