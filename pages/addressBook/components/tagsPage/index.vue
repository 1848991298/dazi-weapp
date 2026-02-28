<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class=""><text class="cuIcon-back" @click="back_"></text></view>
					<view>标签</view>
					<view class="text-333 fu-fs28 text-weight-400"></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-f9 padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class="height-100 bg-white flex align-center" @click="add">
				<image :src="BASE_STATIC_URL + 'addtags.png'" class="width-40 height-40 margin-right-16 margin-left-32" mode="aspectFill"></image>
				<view class="fu-fs28" style="color: #58BE6B;">新建标签</view>
			</view>
		</view>

		<view class="padding-right-32 padding-left-32">
			<BenChatBox @change="edit(item)" v-for="(item,index) in list" :key="index" :outLine="true" :disabled="true" :DIY="true">
				<template #DIY>
					<view class="margin-bottom-24">
						<view class="text-333 fu-fs32 margin-bottom-8">{{item.name}}<text v-if="item.users > 0">（{{item.users}}）</text></view>
						<view class=" flex flex-wrap">
							<view v-for="(item1,index1) in item.last_users" :key="index1" class="text-999 fu-fs24">
								{{item.last_users.length > 0 && index1 !== 0 ? ',': ''}}{{item1.remark === '' ? item1.nickname : item1.remark}}
							</view>
						</view>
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
			form: {
				from: '',
				api_token: '',
				keyword: '' // 关键字
			},
			list: []
		};
	},
	onShow() {
		if(this.$store.state.WSURL) {
			this.getList();
		}
	},
	methods: {
		async getList() {
			let { api_token, uid } = this.$store.state.WSURL;
			this.form = {
				from: uid,
				api_token
			};
			let res = await this.$api.post(global.apiUrls.getAllTags, this.form);
			console.log(res);
			if(res.data.code === '1') {
				this.list = res.data.data
			}
		},
		add() {
			uni.navigateTo({
				url: '/pages/addressBook/components/addTags/index'
			});
		},
		edit(val){
			uni.navigateTo({
				url: `/pages/addressBook/components/addTags/index?id=${val.id}&name=${val.name}&type=${1}`
			});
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
