<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="text-333 fu-fs28 text-weight-500 fu-fs36" @click="showConfig = true">···</view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 140 + StatusBar + 'rpx' }"></view>
		<view class="padding-right-32 padding-left-32 bg-white " style="overflow: hidden;">
			<view class="flex  padding-bottom-32">
				<view class="">
					<image :src="info.avatar" class="width-100 height-100 radius-10" mode="aspectFill"></image>
				</view>
				<view class="margin-left-16 ">
					<view class="fu-fs32 text-333 text-weight-500 margin-bottom-8"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' : 'fu-fs40']">
						{{ info.remark === '' ? info.nickname : info.remark }}
					</view>
					<view class="text-999 fu-fs24"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
						昵称：{{ info.nickname }}</view>
					<view class="text-999 fu-fs24 margin-top-4 margin-bottom-4"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
						ID：{{ info.mid }}</view>
					<view class="text-999 fu-fs24"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
						地区：{{ info.province === '' ? '无' : info.province }}</view>
				</view>
			</view>
			<view v-if="contentR"
				style="background-color: #f5f5f5;border: 1px solid #eee;border-radius: 8rpx;padding: 20rpx;margin: 0 0 20px;">
				{{ contentR }}
			</view>
			<view class="flex align-center justify-between" @click="toRemark" v-if="info.is_friend === 1">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">设置备注</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
		</view>
		<view class="margin-top-13 bg-white padding-right-32 padding-left-32" @click="moreInfo">
			<view class="flex align-center justify-between">
				<view class="fu-fs28 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">更多信息</view>
				<image :src="BASE_STATIC_URL + 'my/right-icon1.png'" class="width-40 height-40" mode=""></image>
			</view>
		</view>
		<!-- 非好友 -->
		<view class="margin-top-13 bg-white padding-right-32 padding-left-32" v-if="info.is_friend !== 1"
			@click="addTo">
			<view v-if="!contentR" class="flex align-center justify-center">
				<view class="fu-fs32 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' : 'fu-fs40']"
					style="color: #58BE6B;">添加到通讯录</view>
			</view>
			<view v-else class="flex align-center justify-center">
				<view class="fu-fs32 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' : 'fu-fs40']"
					style="color: #58BE6B;">前往验证</view>
			</view>
		</view>
		<!-- 好友 -->
		<view class="margin-top-13 bg-white padding-right-32 padding-left-32" v-if="info.is_friend === 1">
			<view class="flex align-center justify-center" @click="createdSession">
				<image :src="BASE_STATIC_URL + 'messageIcon.png'" class="width-40 height-40 margin-right-8" mode=""></image>
				<view class="fu-fs32 text-333 padding-top-32 padding-bottom-32"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' : 'fu-fs40']"
					style="color: #58BE6B;">发消息</view>
			</view>
		</view>

		<!-- 弹出操作 -->
		<u-popup :show="showConfig" :round="10" mode="bottom" @close="showConfig = false" @open="open">
			<view>
				<view @click="
						showConfigTou = true;
						showConfig = false;
					" class="height-100 bg-white line-height-100 border-bottom"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']"
					style="text-align: center;color: #6C93FF;">
					投诉
				</view>
				<view @click="delUser" v-if="info.is_friend === 1"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']"
					class="height-100 bg-white line-height-100" style="text-align: center;color: #E75E58;">删除好友</view>
				<view class="height-20 bg-f8"></view>
				<view class="height-100 bg-white line-height-100 text-999"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']"
					style="text-align: center;" @click="showConfig = false">取消</view>
			</view>
		</u-popup>
		<u-popup :show="showConfigTou" :round="10" mode="bottom" @close="showConfigTou = false" :closeable="true">
			<view>
				<view class="height-100 bg-white line-height-100 border-bottom text-333 fu-fs36 text-weight-500"
					:class="[fontSizeConfig == 0 ? 'fu-fs28' : fontSizeConfig == 1 ? 'fu-fs36' : 'fu-fs44']"
					style="text-align: center;">投诉</view>
				<view class="padding-right-24 padding-left-24">
					<view class="text-999 fu-fs28 margin-top-24 margin-bottom-24"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
						请选择投诉原因：</view>
					<view v-for="(item, index) in typeList" :key="index"
						class="flex align-center justify-between margin-bottom-24">
						<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
							{{ item.name }}
						</view>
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
		<!-- 删除确认 -->
		<u-modal :show="showDel" title="删除该好友" showCancelButton @cancel="
				showDel = false;
				showConfig = true;
			" @confirm="confirm">
			<view>确认删除？</view>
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
				showDel: false,
				value: '',
				form: {
					from: '',
					api_token: '',
					to: ''
				},
				showConfig: false,
				showConfigTou: false,
				info: {},
				typeList: [],
				contentR: null
			};
		},
		onLoad(options) {
			uni.showLoading({
				title: '加载中'
			});
			console.log(options);
			if (options) {
				this.form.to = options.id;
				if (options.remak) {
					this.contentR = options.remak;
				}
			}
			if (this.$store.state.WSURL) {
				this.getList();
				this.gettypes();
			}
		},
		onShow() {
			// 更新信息
			let that = this;
			uni.$on('update', () => {
				that.getList();
			});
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
			addTo() {
				if (this.contentR) {
					uni.navigateBack()
					return
				}
				uni.navigateTo({
					url: `/pages/addressBook/components/addFirendRemark/index?uid=${this.form.to}`
				});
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
					to: this.form.to,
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
					if (res.data.msg == '发帖速度过快，请稍后') {
						this.$message.info('已投诉该用户，请勿重复提交');
						return
					}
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
			async createdSession() {
				let realList = this.$store.state.sessionUserList.filter(i => {
					return i.to == this.form.to
				})
				if (realList.length > 0) {
					// 进入聊天页面
					let name = realList[0].remark !== '' ? realList[0].remark : realList[0].userInfo.nickname;
					let id = realList[0].session_id;
					let to = realList[0].to;
					let isTop = realList[0].isTop;
					uni.navigateTo({
						url: `/pages/addressBook/components/chatReal/index?type=one&name=${name}&id=${id}&to=${to}&isTop=${isTop}`
					});
				} else {
					let {
						api_token,
						uid
					} = this.$store.state.WSURL;
					let data = {
						from: uid,
						session_id: `C2C-${this.form.to}`,
						api_token
					};
					let res = await this.$api.post(global.apiUrls.createdSession, data);
					console.log(res);
					if (res.data.code === '1') {
						uni.setStorageSync('get_zhuan_info', res.data.data);
						let objCom = {
							id: res.data.data.session_id,
							obj: res.data.data
						};
						this.$store.commit('ADD_USER_SESSION_LIST', objCom);
						// 进入聊天页面
						let name = res.data.data.remark !== '' ? res.data.data.remark : res.data.data.userInfo
							.nickname;
						let id = res.data.data.session_id;
						let to = res.data.data.to;
						let isTop = res.data.data.isTop;
						uni.navigateTo({
							url: `/pages/addressBook/components/chatReal/index?type=one&name=${name}&id=${id}&to=${to}&isTop=${isTop}`
						});
					}
				}
			},
			// 确认删除
			async confirm() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					api_token,
					to: this.form.to
				};
				let res = await this.$api.post(global.apiUrls.delUser, form);
				console.log(res);
				this.showDel = false;
				if (res.data.code === '1') {
					this.$message.info('删除成功');
					// 通知更新
					// uni.$emit('updateList')
					this.$store.commit('UPDATE_DEL_USER_SESSION_LIST', this.form.to);
					setTimeout(() => {
						uni.navigateBack();
					}, 500);
				}
			},
			//	删除好友
			async delUser() {
				this.showDel = true;
				this.showConfig = false;
			},
			async getList() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				this.form.from = uid;
				this.form.api_token = api_token;
				let res = await this.$api.post(global.apiUrls.userDetails, this.form);
				console.log(res);
				uni.hideLoading();
				if (res.data.code === '1') {
					this.info = res.data.data;
					return;
				}
				if (res.data.code == '-999') {
					uni.redirectTo({
						url: '/pages/user/user/info/index'
					});
					return;
				}
			},
			open() {},
			toRemark() {
				let str = this.info.tag_name.map(i => i.name).toString();
				console.log(str);
				uni.navigateTo({
					url: `/pages/addressBook/components/setRemark/index?id=${this.info.uid}&nickname=${this.info.remark}&names=${str}`
				});
			},
			// 更多信息
			moreInfo() {
				uni.navigateTo({
					url: `/pages/addressBook/components/moreInfo/index?intro=${this.info.intro}&source=${this.info.source}&group_count=${this.info.group_count}`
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
