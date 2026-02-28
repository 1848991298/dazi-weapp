<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class=""><text class="cuIcon-back" @click="back_"></text></view>
					<view>添加朋友</view>
					<view class="text-333 fu-fs28 text-weight-400"></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-f9 padding-bottom-24 padding-right-32 padding-left-32"
			:style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<input class="sea_ radius-36 bg-white text-bf fu-fs28 height-72 padding-left-60" type="text"
				placeholder="ID/手机号" @confirm="confirm" />
		</view>

		<view class="padding-right-32 padding-left-32">
			<BenChatBox UpaddingLeft="0" :name="item.nickname" :desc="item.remark" :path="item.avatar"
				v-for="(item, index) in list" :key="index" :outLine="true" :showNum="false" :showConfig="true"
				:disabled="true">
				<template #config>
					<view
						v-if="item.is_friend == 0 && item.from_status == -1 || item.is_friend == 0 && item.to_status == 2 "
						class="flex align-center">
						<BenBtn title="添加" @change="change(item)" />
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
				indexList: ['三天前'],
				list: []
			};
		},
		methods: {
			change(val) {
				console.log(val)
				uni.navigateTo({
					url: `/pages/addressBook/components/addFirendRemark/index?uid=${val.uid}`
				});
			},
			async confirm(val) {
				console.log(val);
				let data = this.$store.state.WSURL;
				console.log(data);
				let form = {
					from: data.uid,
					keyword: val.detail.value,
					count: 15,
					api_token: data.api_token
				};
				let res = await this.$api.post(global.apiUrls.getUserLikeFList, form);
				console.log(res);
				this.list = res.data.data;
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
