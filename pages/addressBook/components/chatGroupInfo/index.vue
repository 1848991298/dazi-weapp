<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="text-333  text-weight-400"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">
						聊天信息({{ groupInfo.memberUserCount }})</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>

		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 112 + StatusBar + 'rpx' }"></view>
		<view class="bg-white padding-bottom-32">
			<view class="flex flex-wrap">
				<view @click="changeUserInfo(item)" class="flex flex-column align-center margin-bottom-32"
					v-for="(item, index) in groupInfo.memberLast" :key="index">
					<image :src="item.avatar"
						class="width-100 height-100 radio-10 margin-left-24 margin-right-24 margin-bottom-10"
						style="border-radius: 12rpx;" mode="aspectFill"></image>
					<view class="cuts"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">
						{{ item.nickname }}
					</view>
				</view>
				<!-- 添加群员 -->
				<image @click="toAddMember" :src="BASE_STATIC_URL + 'adds_.png'"
					class="width-100 height-100 radio-10 margin-left-24 margin-right-24" mode="aspectFill"></image>
				<!-- 删除群员 -->
				<image v-if="Number(userRole) > 1" @click="toDelMember" :src="BASE_STATIC_URL + 'cuts_.png'"
					class="width-100 height-100 radio-10 margin-left-24 margin-right-24" mode="aspectFill"></image>
			</view>
			<view class="flex justify-center margin-top-26" @click="lookAllUser">
				<view class="margin-right-16"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">查看全部群成员
				</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
		</view>
		<!-- 1 -->
		<view class="margin-top-13 bg-white padding-right-32 padding-left-32">
			<view class="flex  justify-between border-bottom" @click="updateImgs">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32 flex-shrink margin-right-8"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">群聊头像</view>
				<view class="flex align-center">
					<view v-if="groupInfo.thumb.split('?').length <= 1" class="width-500"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']"
						style="text-align: right;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;">
						未设置
					</view>
					<image v-else :src="groupInfo.thumb.split('?').length <= 1 ? '' : groupInfo.thumb"
						class="width-40 height-40" mode=""></image>
					<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
				</view>
			</view>
			<view class="flex  justify-between border-bottom" @click="updateName(1)">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32 flex-shrink margin-right-8"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">群聊名称</view>
				<view class="flex align-center">
					<view class="width-500"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']"
						style="text-align: right;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;">
						{{ groupInfo.name }}
					</view>
					<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
				</view>
			</view>
			<view class="flex align-center justify-between border-bottom" @click="erCode">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">群二维码</view>
				<view class="">
					<image :src="BASE_STATIC_URL + 'my/code-icon.png'" class="width-40 height-40" mode=""></image>
					<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
				</view>
			</view>
			<view class=" align-center justify-between padding-bottom-20" @click="contents">
				<view class="fu-fs28 text-333 padding-top-32  flex-shrink margin-right-20"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">群公告</view>
				<view class="flex justify-between">
					<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">
						{{ groupInfo.intro === '' ? '暂无公告' : groupInfo.intro }}
					</view>
					<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40 flex-shrink" mode="">
					</image>
				</view>
			</view>
		</view>
		<!-- 2 -->
		<view class="margin-top-13 padding-right-32 padding-left-32 bg-white">
			<view class="flex align-center justify-between" @click="getGroupList_">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">查找聊天记录
				</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
			<view class="flex align-center justify-between" @click="clearMessage">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">清空聊天记录
				</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
			<view class="flex align-center justify-between">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">免打扰</view>
				<view class="flex align-center">
					<u-switch v-model="valueMian" @change="changeSwitchMian" activeColor="#5ac725"></u-switch>
				</view>
			</view>
			<view class="flex align-center justify-between" v-if="Number(userRole) >= 3">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">全员禁言</view>
				<view class="flex align-center">
					<u-switch v-model="noSay" @change="changeSwitchMianSay" activeColor="#5ac725"></u-switch>
				</view>
			</view>
			<view class="flex align-center justify-between" v-if="Number(userRole) > 1">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">入群验证</view>
				<view class="flex align-center">
					<u-switch :disabled="Number(userRole) <= 1" v-model="isCheck" @change="changeSwitch"
						activeColor="#5ac725"></u-switch>
				</view>
			</view>
			<view class="flex align-center justify-between" v-if="Number(userRole) >= 3">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">禁止查看群成员
				</view>
				<view class="flex align-center">
					<u-switch v-model="noLook" @change="changeSwitchMianLook" activeColor="#5ac725"></u-switch>
				</view>
			</view>
			<view class="flex align-center justify-between">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">置顶群聊</view>
				<view class="flex align-center">
					<u-switch v-model="isTop" @change="changeSwitchTop" activeColor="#5ac725"></u-switch>
				</view>
			</view>
		</view>
		<!-- 3 -->
		<view class="margin-top-13 bg-white padding-right-32 padding-left-32">
			<view class="flex align-center justify-between border-bottom" @click="updateName(0)">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">我在群里的昵称
				</view>
				<view class="flex align-center">
					<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">
						{{ backMyNickName }}</view>
					<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
				</view>
			</view>
			<view v-if="Number(userRole) >= 3" class="flex align-center justify-between " @click="setMan">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">设置群管理员
				</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
		</view>
		<!-- 清空 -->
		<u-modal :closeOnClickOverlay="true" :show="showClear" title="清空聊天记录" content="" :showCancelButton="true"
			confirmColor="#58BE6B" @cancel="showClear = false" @confirm="confirmClear" @close="showClear = false">
			<view class="text-333 fu-fs28" style="text-align: center;"
				:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">一旦清除将无法恢复,确认删除吗
			</view>
		</u-modal>
		<!-- 删除 -->
		<view @click="delGroup" class="margin-top-13 fu-fs32 text-weight-500 height-108 line-height-108 bg-white"
			style="color: #E75E58;text-align: center;"
			:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">删除并退出</view>
		<!-- 删除确认 -->
		<u-modal :closeOnClickOverlay="true" :show="showDel" title="确认退出群聊" content="" :showCancelButton="true"
			confirmColor="#58BE6B" @cancel="showDel = false" @confirm="confirm" @close="showDel = false">
			<view>
				<view v-if="groupInfo.role == 3" class="text-333 fu-fs28"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']"
					style="text-align: center;">由于您是群主，一旦退出将解散该群聊
				</view>
				<!-- <view v-else class="text-333 fu-fs28" style="text-align: center;">您将退出群聊</view> -->
				<view v-if="groupInfo.role == 3" class="text-333 fu-fs28"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']"
					style="text-align: center;">是否确认退出</view>
			</view>
		</u-modal>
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
				noLook: false,
				noSay: false,
				valueMian: false,
				showClear: false,
				isCheck: false, // 入群验证
				isTop: false, // 置顶
				showDel: false,
				showConfigTou: false,
				value: '',
				groupInfo: {
					thumb: ''
				},
				myName: '',
				nickList: [],
				allGroupMList: [],
				editIntor: {},
				userRole: 1 // 用户权限
			};
		},
		onLoad(options) {
			if (options) {
				this.groupId = options.id;
				this.getList();
				this.getNick();
				this.getAllMembers();
				this.getMessageStop()
			}
			// 更新群信息
			uni.$on('updateGroupInfo', () => {
				this.getList();
				this.getNick();
				this.getAllMembers();
			});
			// 本地更新群名称
			uni.$on('updateGroupName', val => {
				this.groupInfo.name = val;
			});
			// 本地更新我的群内名称
			uni.$on('updateMyName', val => {
				let {
					uid,
					user_info
				} = this.$store.state.WSURL;
				this.nickList.map(i => {
					if (i.uid == uid) {
						i.nickname = val;
					}
				});
			});
		},
		watch: {
			lookConfig: function(news) {
				if (news) {
					console.log('监听了', news);
					if (news.length > 0 && news.indexOf(this.groupId) !== -1 && Number(userRole) < 3) {
						// 关闭查看成员
						this.noLook = true
					} else {
						// 开启
						this.noLook = false
					}
				}
			}
		},
		computed: {
			lookConfig() {
				return this.$store.state.noLookList
			},
			backMyNickName() {
				let {
					uid,
					user_info
				} = this.$store.state.WSURL;
				if (this.nickList.length <= 0) {
					return user_info.nickname;
				} else {
					let real = this.nickList.filter(i => {
						return i.uid === uid;
					});
					if (real.length > 0) {
						// 我有备注名
						return real[0].nickname;
					} else {
						return user_info.nickname;
					}
				}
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
				this.idList = res.data.data.group_id
				if (res.data.data.group_id.indexOf(this.groupId) !== -1) {
					this.valueMian = true
				} else {
					this.valueMian = false
				}

			},
			// 禁止查看群成员
			async changeSwitchMianLook() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					api_token,
					from: uid,
					group_id: this.groupId,
					is_show_user: this.noLook ? 'off' : 'on',
				};
				const res = await this.$api.post(global.apiUrls.postNolook, data)
				console.log(res);
				if (res.data.code == 1) {
					if (this.noLook) {
						this.$message.info('关闭查看群成员功能')
					} else {
						this.$message.info('开启查看群成员功能')
					}
				}
			},
			// 全员禁言开关
			async changeSwitchMianSay() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					api_token,
					from: uid,
					group_id: this.groupId,
					is_shutup: this.noSay ? 'on' : 'off',
				};
				const res = await this.$api.post(global.apiUrls.postAllpersonNosay, data)
				console.log(res);
				if (res.data.code == 1) {
					if (this.noSay) {
						this.$message.info('开启全群禁言')
					} else {
						this.$message.info('解除全群禁言')
					}
				}
			},
			// 免打扰
			async changeSwitchMian() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					api_token,
					from: uid,
					type: 2,
					group_id: this.groupId,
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
			updateImgs() {
				if (Number(this.userRole) < 3) return;
				if (this.groupInfo.thumb.split('?').length > 1) {
					uni.navigateTo({
						url: `/pages/addressBook/components/updateGroupImg/index?id=${this.groupId}&path=${this.groupInfo.thumb}`
					});
				} else {
					uni.navigateTo({
						url: `/pages/addressBook/components/updateGroupImg/index?id=${this.groupId}`
					});
				}
			},
			clearMessage() {
				this.showClear = true;
			},
			async confirmClear() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					session_id: `GRP-${this.groupId}`,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.clearUserMessage, form);
				console.log(res);
				this.showClear = false;
				if (res.data.code == 1) {
					this.$message.info('已清空聊天记录');
					this.$store.commit('CLEAR_MESSAHE_GROUP', this.groupId);
				} else {
					this.$message.info(res.data.msg);
				}
			},
			getGroupList_() {
				uni.navigateTo({
					url: `/pages/addressBook/components/searchMessageHL/index?sessionId=GRP-${this.groupId}`
				});
			},
			changeUserInfo(val) {
				if (this.noLook && Number(this.userRole) < 3) return this.$message.info('群主已关闭该功能')
				uni.navigateTo({
					url: `/pages/addressBook/components/chatUserInfo/index?id=${val.uid}`
				});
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
					group_id: this.groupId,
					size: 500
				};
				let res = await this.$api.post(global.apiUrls.getAllmembers, data);
				console.log(res);
				if (res.data.code === '1') {
					this.allGroupMList = res.data.data.data;
					this.$store.commit('SET_GROUP_ALLMEMBERS', res.data.data.data);
					let real = res.data.data.data.filter(i => {
						return i.uid == uid;
					});
					this.userRole = real[0].role;
				}
			},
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
				console.log(res);
				this.nickList = res.data.data;
			},
			async getList() {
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
				if (res.data.code == '1') {
					this.groupInfo = res.data.data;
					this.isCheck = res.data.data.is_verify ? true : false;
					this.isTop = res.data.data.is_top === 1 ? true : false;
					this.noSay = res.data.data.is_shutup == 1 ? true : false;
					this.myName = user_info.nickname;
					this.noLook = res.data.data.is_show_user === 1 ? false : true
					this.editIntor = {
						...res.data.data.edit_intro,
						time: res.data.data.edit_intro_time
					};
				}
			},
			// 群二维码
			erCode() {
				uni.navigateTo({
					url: `/pages/user/user/codePage/index?type=group&id=${this.groupId}`
				});
			},
			// 添加群成员
			toAddMember() {
				uni.navigateTo({
					url: `/pages/addressBook/components/addGroupMembers/index?type=${1}&id=${this.groupId}`
				});
			},
			// 删除群成员
			toDelMember() {
				uni.navigateTo({
					url: `/pages/addressBook/components/addGroupMembers/index?type=${0}&id=${this.groupId}&role=${this.userRole}`
				});
			},
			// 设置群管理员
			setMan() {
				if (Number(this.userRole) <= 1) return;
				uni.navigateTo({
					url: `/pages/addressBook/components/groupMembersConfig/index?type=${3}&id=${this.groupId}`
				});
			},
			// 删除群
			delGroup() {
				this.showDel = true;
			},
			// 群公告
			contents() {
				uni.setStorageSync('local_intor', this.editIntor);
				uni.navigateTo({
					url: `/pages/addressBook/components/groupContent/index?content=${this.groupInfo.intro}&id=${this.groupId}&userRole=${this.userRole}`
				});
			},
			// 修改群里的昵称
			updateName(val) {
				if (val) {
					if (Number(this.userRole) <= 1) return;
					uni.navigateTo({
						url: `/pages/addressBook/components/updateUserName/index?id=${this.groupId}&type=${val}&name=${this.groupInfo.name}`
					});
				} else {
					uni.navigateTo({
						url: `/pages/addressBook/components/updateUserName/index?id=${this.groupId}&type=${val}&name=${this.backMyNickName}`
					});
				}
			},
			// 查看群成员
			lookAllUser() {
				if (this.noLook && Number(this.userRole) < 3) return this.$message.info('群主已关闭该功能')
				uni.navigateTo({
					url: `/pages/addressBook/components/chatGroupUserList/index?id=${this.groupId}&userRole=${this.userRole}`
				});
			},
			// 查看聊天记录
			toDetail() {
				uni.navigateTo({
					url: '/pages/usePack/details/serachDetail'
				});
			},
			// 删除确认
			async confirm() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: this.groupId
				};
				let res = await this.$api.post(global.apiUrls.noGroupError, data);
				if (res.data.code === '1') {
					this.showDel = false;
					this.$message.info('操作成功');
					// 本地删除群会话
					// this.$store.commit('UPDATE_SESSION_GROUP_LIST', this.groupId);
					setTimeout(() => {
						uni.switchTab({
							url: '/pages/usePack/home/index'
						});
					}, 500);
				}
			},
			// 删除开启
			del() {
				this.showDel = true;
			},
			// 入群验证
			async changeSwitch(val) {
				console.log(val);
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let obj = {
					api_token,
					from: uid,
					is_verify: '',
					group_id: this.groupId
				};
				if (val) {
					obj.is_verify = 'on';
				} else {
					obj.is_verify = 'off';
				}
				let res = await this.$api.post(global.apiUrls.changeIntoGroup, obj);
				console.log(res);
				if (res.data.code == 1) {
					this.$message.info('设置成功');
				} else {
					this.isCheck = !val;
					this.userRole = 1;
					this.$message.info(res.data.msg);
				}
			},
			// 置顶群聊
			async changeSwitchTop(val) {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					session_id: this.groupInfo.session_id,
					from: uid,
					api_token,
					is_top: 0
				};
				if (val) {
					data.is_top = 1;
				} else {
					data.is_top = 0;
				}
				let res = await this.$api.post(global.apiUrls.setGroupTop, data);
				console.log(res);
				// 通知修改本地会话列表置顶状态
				// this.$store.commit('UPDATE_GROUP_IS_TOP_STATUS', { top: data.is_top, session_id: data.session_id });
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

	.cuts {
		width: 100rpx;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		text-align: center;
	}
</style>
