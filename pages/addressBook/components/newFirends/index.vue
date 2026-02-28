<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view>新的朋友</view>
					<view class=""></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40" @click="toAdd">添加朋友</view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-f9 padding-bottom-24 padding-right-32 padding-left-32"
			:style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<input v-model="keys" @input="changeF"
				class="sea_ radius-36 bg-white text-bf fu-fs28 height-72 padding-left-60" type="text"
				placeholder="用户名" />
		</view>
		<view v-if="listPre.length > 0" class="height-64 bg-f8 padding-left-32 line-height-64 text-333 fu-fs24"
			style="background: #efefef;">近三天</view>
		<view class="padding-right-32 padding-left-32">
			<BenChatBox :name="item.flow === 'out' ? item.to_user.nickname : item.from_user.nickname"
				:desc="item.content" v-for="(item, index) in listPre" :key="index"
				:path="item.flow === 'out' ? item.to_user.avatar : item.from_user.avatar" :outLine="true"
				:showNum="false" :showConfig="true" :disabled="true" @change="changeU(item)">
				<template #config>
					<view v-if="item.flow === 'in' && item.status === 0" class="flex align-center">
						<BenBtn @change="changeCheck(item, 0)" title="拒绝" background="#f6f6f6" color="#999"
							margin="0 24rpx 0 0" />
						<BenBtn @change="changeCheck(item, 1)" title="同意" />
					</view>
					<view v-if="item.flow === 'out'" class="flex align-center fu-fs28 text-999">
						{{ formatterStatus(item.status) }}
					</view>
					<view v-if="item.flow === 'in' && item.status !== 0" class="flex align-center fu-fs28 text-999">
						{{ formatterStatus(item.status) }}
					</view>
				</template>
			</BenChatBox>
		</view>
		<view v-if="listAfter.length > 0" class="height-64 bg-f8 padding-left-32 line-height-64 text-333 fu-fs24"
			style="background: #efefef;">三天前</view>
		<view class="padding-right-32 padding-left-32">
			<BenChatBox :name="item.flow === 'out' ? item.to_user.nickname : item.from_user.nickname"
				:desc="item.content" v-for="(item, index) in listAfter" :key="index"
				:path="item.flow === 'out' ? item.to_user.avatar : item.from_user.avatar" :outLine="true"
				:showNum="false" :showConfig="true" :disabled="true" @change="changeU(item)">
				<template #config>
					<view v-if="item.flow === 'in' && item.status === 0" class="flex align-center">
						<BenBtn @change="changeCheck(item, 0)" title="拒绝" background="#f6f6f6" color="#999"
							margin="0 24rpx 0 0" />
						<BenBtn @change="changeCheck(item, 1)" title="同意" />
					</view>
					<view v-if="item.flow === 'out'" class="flex align-center fu-fs28 text-999">
						{{ formatterStatus(item.status) }}
					</view>
					<view v-if="item.flow === 'in' && item.status !== 0" class="flex align-center fu-fs28 text-999">
						{{ formatterStatus(item.status) }}
					</view>
				</template>
			</BenChatBox>
		</view>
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
				keys: '',
				list: [],
				oneMs: 86400000,
				listAfter: [], // 三天前
				listPre: [] // 三天内
			};
		},
		onShow() {
			this.getList();
		},
		methods: {
			changeU(val) {
				console.log(val)
				if (val.flow === 'in' && val.status === 0) {
					uni.navigateTo({
						url: `/pages/addressBook/components/chatUserInfo/index?id=${val.from_user.uid}&remak=${val.content}`
					})
					return
				}
				let uids = ''
				if (val.flow === 'out') {
					uids = val.to_user.uid
				} else {
					uids = val.from_user.uid
				}
				uni.navigateTo({
					url: `/pages/addressBook/components/chatUserInfo/index?id=${uids}`
				})
			},
			changeF() {
				let real = this.list.filter(i => {
					return i.from_user.nickname.indexOf(this.keys) !== -1;
				});
				console.log(real);
				let arr = []; // 三天内
				let arr1 = []; // 三天前
				real.map(item => {
					let cut = getDate() - getDate(item.create_time);
					if (Number(cut) / this.oneMs > 3) {
						arr1.push(item);
					} else {
						console.log(item);
						arr.push(item);
					}
				});
				this.listAfter = arr1;
				this.listPre = arr;
			},
			formatterStatus(val) {
				if (val == 0) {
					return '等待审核通过';
				}
				if (val == 1) {
					return '已通过';
				}
				if (val == 2) {
					return '已拒绝';
				}
				if (val == 3) {
					return '已失效';
				}
			},
			toAdd() {
				uni.navigateTo({
					url: '/pages/addressBook/components/addfirends/index'
				});
			},
			async getList() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					api_token
				};
				let res = await this.$api.post(global.apiUrls.getApplyToFriends, form);
				console.log(res);
				let arr = []; // 三天内
				let arr1 = []; // 三天前
				if (res.data.code === '1') {
					this.list = res.data.data.data;
					res.data.data.data.map(item => {
						let cut = getDate() - getDate(item.create_time);
						if (Number(cut) / this.oneMs > 3) {
							arr1.push(item);
						} else {
							console.log(item);
							arr.push(item);
						}
					});
					this.listAfter = arr1;
					this.listPre = arr;
				}
			},
			getDate(val) {
				let date = new Date(val).getTime();
				return date;
			},
			// 通过/拒绝
			async changeCheck(val, type) {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					to: val.from_user.uid,
					status: type,
					api_token: api_token
				};
				let res = await this.$api.post(global.apiUrls.checkApplyToFriends, form);
				console.log(res);
				if (res.data.code === '1') {
					let localSobj = {
						content: '',
						to: val.from_user.uid,
						from: res.data.data.payload.formUserInfo.uid,
						groupInfo: null,
						group_id: 0,
						is_top: 0,
						userInfo: val.from_user,
						session_id: `C2C-${val.from_user.uid}`,
						type: 1,
						update_time: res.data.data.time,
						noread: 0,
						remark: '',
						pinyin: val.from_user.pinyin
					}
					if (type == 1) {
						this.$store.commit('UPDATE_GET_FRIEND_SESSION_LIST', localSobj)
					}
					this.getList();
				} else {
					this.$message.info(res.data.msg)
				}
			}
		}
	};
</script>

<style>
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
		left: 20rpx;
	}
</style>
