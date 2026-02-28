<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class=""><text class="cuIcon-back" @click="back_"></text></view>
					<view>入群验证</view>
					<view class="text-333 fu-fs28 text-weight-400"></view>
				</view>
			</template>
		</BenNavigation>
		<view :style="{ paddingTop: 120 + StatusBar + 'rpx' }"></view>
		<BenEmpty v-if="listPre.length <= 0 && listAfter.length <= 0" />
		<view v-if="listPre.length > 0" class="height-64 bg-f8 padding-left-32 line-height-64 text-333 fu-fs24"
			style="background: #efefef;">近三天</view>
		<view class="padding-right-32 padding-left-32">
			<BenChatBox :name="item.name" desc="入群" v-for="(item, index) in listPre" :key="index" :path="item.avatar"
				:outLine="true" :showNum="false" :showConfig="true" :disabled="true" @change="changeU(item)">
				<template #config>
					<!-- 我是被申请人 -->
					<view v-if="item.is_apply == 2 && item.is_check == 0 && item.status == 0" class="flex align-center">
						<BenBtn @change="changeCheck(item, 2)" title="拒绝" background="#f6f6f6" color="#999"
							margin="0 24rpx 0 0" />
						<BenBtn @change="changeCheck(item, 1)" title="同意" />
					</view>
					<!-- 我是审批人 -->
					<view v-if="item.is_apply == 1 && item.is_check == 1 && item.status == 0" class="flex align-center">
						<BenBtn @change="changeCheck(item, 2)" title="拒绝" background="#f6f6f6" color="#999"
							margin="0 24rpx 0 0" />
						<BenBtn @change="changeCheck(item, 1)" title="同意" />
					</view>
					<view v-if="item.is_apply == 2 && item.is_check == 0 && item.status != 0"
						class="flex align-center fu-fs28 text-999">{{ formatterStatus_(item) }}</view>
					<view v-if="item.is_check == 1 && item.is_apply == 2" class="flex align-center fu-fs28 text-999">
						{{ formatterStatus(item) }}</view>
					<view v-if="item.is_check == 1 && item.is_apply == 1 && item.status >= 1"
						class="flex align-center fu-fs28 text-999">{{ formatterStatusK(item) }}</view>
				</template>
			</BenChatBox>
		</view>
		<view v-if="listAfter.length > 0" class="height-64 bg-f8 padding-left-32 line-height-64 text-333 fu-fs24"
			style="background: #efefef;">三天前</view>
		<view class="padding-right-32 padding-left-32">
			<BenChatBox :name="item.name" desc="入群" v-for="(item, index) in listAfter" :key="index" :path="item.avatar"
				:outLine="true" :showNum="false" :showConfig="true" :disabled="true" @change="changeU(item)">
				<template #config>
					<view v-if="item.is_apply == 2 && item.is_check == 0 && item.status == 0" class="flex align-center">
						<BenBtn @change="changeCheck(item, 2)" title="拒绝" background="#f6f6f6" color="#999"
							margin="0 24rpx 0 0" />
						<BenBtn @change="changeCheck(item, 1)" title="同意" />
					</view>
					<view v-if="item.is_apply == 2 && item.is_check == 0 && item.status != 0"
						class="flex align-center fu-fs28 text-999">{{ formatterStatus_(item) }}</view>
					<view v-if="item.is_check == 1 && item.is_apply == 2" class="flex align-center fu-fs28 text-999">
						{{ formatterStatus(item) }}</view>
					<view v-if="item.is_check == 1 && item.is_apply == 1" class="flex align-center fu-fs28 text-999">
						{{ formatterStatusK(item) }}</view>
				</template>
			</BenChatBox>
		</view>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
	import BenEmpty from '@/pages/addressBook/useComponents/ben-empty/ben-empty.vue';
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn,
			BenEmpty
		},
		data() {
			return {
				list: [],
				oneMs: 86400000,
				listAfter: [], // 三天前
				listPre: [] // 三天内
			};
		},
		onLoad() {
			this.getList();
		},
		methods: {
			changeU(val) {
				let {
					uid
				} = this.$store.state.WSURL;
				if (uid == val.uid) return;
				uni.navigateTo({
					url: `/pages/addressBook/components/chatUserInfo/index?id=${val.uid}`
				});
			},
			formatterStatusK(val) {
				if (val.status == 0) {
					return '等待管理员同意';
				}
				if (val.status == 1) {
					return '管理员已同意';
				}
				if (val.status == 2) {
					return '管理员已拒绝';
				}
				if (val.status == 3) {
					return '已失效';
				}
			},
			formatterStatus_(val) {
				if (val.status == 0) {
					return '等待对方同意';
				}
				if (val.status == 1) {
					return '已加入群聊';
				}
				if (val.status == 2) {
					return '已拒绝加入群聊';
				}
				if (val.status == 3) {
					return '已失效';
				}
			},
			formatterStatus(val) {
				console.log(val);
				if (val.is_check == 1 && val.is_apply == 2) {
					if (val.status == 0) {
						return '等待对方同意';
					}
					if (val.status == 1) {
						return '对方已加入群聊';
					}
					if (val.status == 2) {
						return '对方拒绝加入群聊';
					}
					if (val.status == 3) {
						return '已失效';
					}
				}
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
				let res = await this.$api.post(global.apiUrls.getApplyToGroup, form);
				console.log(res);
				let arr = []; // 三天内
				let arr1 = []; // 三天前
				if (res.data.code === '1') {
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
			async changeCheck(val, type) {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let form = {
					from: uid,
					api_token,
					apply_id: val.aid,
					status: type
				};
				let res = await this.$api.post(global.apiUrls.userOrSelfApplyToGroup, form);
				console.log(res);
				if (res.data.code === '1') {
					this.getList();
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
		left: 240rpx;
	}
</style>
