<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="text-333 fu-fs28 text-weight-400">聊成员({{ list.length }})</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>

		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 112 + StatusBar + 'rpx' }"></view>
		<view class="bg-white padding-bottom-32">
			<input @input="confirm" v-model="keys" type="text"
				class="width-686 height-64 bg-f9 radius-34 fu-fs24 text-bf padding-left-32"
				style="margin: 0 auto 32rpx;" placeholder="搜索" />
			<view class="flex flex-wrap">
				<view class="flex flex-column align-center margin-bottom-32" v-for="(item, index) in list" :key="index">
					<image :src="item.avatar"
						class="width-100 height-100 radio-10 margin-left-24 margin-right-24 margin-bottom-10"
						style="border-radius: 12rpx;" mode="aspectFill" />
					<view class="cuts"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs32']">
						{{ item.nickname }}</view>
				</view>
				<image @click="toAddMember" :src="BASE_STATIC_URL + 'adds_.png'"
					class="width-100 height-100 radio-10 margin-left-24 margin-right-24" mode="aspectFill"></image>
				<image @click="toDelMember" v-if="Number(userRole) > 1" :src="BASE_STATIC_URL + 'cuts_.png'"
					class="width-100 height-100 radio-10 margin-left-24 margin-right-24" mode="aspectFill"></image>
			</view>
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
				showDel: false,
				showConfigTou: false,
				value: '',
				id: '',
				list: [],
				keys: '',
				listCopy: [],
				userRole: 1
			};
		},
		onLoad(options) {
			if (options) {
				this.id = options.id;
				this.userRole = options.userRole
				this.getList();
			}
			// 更新群信息
			uni.$on('updateGroupInfo', () => {
				this.getList();
			});
		},
		methods: {

			// 添加群成员
			toAddMember() {
				uni.navigateTo({
					url: `/pages/addressBook/components/addGroupMembers/index?type=${1}&id=${this.id}`
				});
			},
			// 删除群成员
			toDelMember() {
				uni.navigateTo({
					url: `/pages/addressBook/components/addGroupMembers/index?type=${0}&id=${this.id}&role=${this.userRole}`
				});
			},
			async getList() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: this.id
				};
				let res = await this.$api.post(global.apiUrls.getAllmembers, data);
				console.log(res);
				if (res.data.code === '1') {
					this.list = res.data.data.data;
					this.listCopy = res.data.data.data
				}
			},
			// 查看聊天记录
			toDetail() {
				uni.navigateTo({
					url: '/pages/usePack/details/serachDetail'
				});
			},
			// switch操作
			changeSwitch() {},
			//
			toRemark() {
				uni.navigateTo({
					url: '/pages/addressBook/components/setRemark/index'
				});
			},
			confirm(val) {
				console.log(val)
				if (this.keys === '') {
					this.list = this.listCopy
					return
				}
				let real = this.list.filter(i => {
					return i.nickname.indexOf(this.keys) !== -1
				})
				this.list = real
			}
		}
	};
</script>

<style>
	page {
		background: #fff;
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
