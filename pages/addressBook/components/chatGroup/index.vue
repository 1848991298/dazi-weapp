<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class=""><text class="cuIcon-back" @click="back_"></text></view>
					<view>群聊</view>
					<view class="text-333 fu-fs28 text-weight-400" @click="toAdd"></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-f9 padding-bottom-24 padding-right-32 padding-left-32" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<input class="sea_ radius-36 bg-white text-bf fu-fs28 height-72 padding-left-60" v-model="keys"  type="text" placeholder="搜索" @input="changeSearch"/>
		</view>
		<view class="padding-right-32 padding-left-32">
			<BenChatBox
				@change="changes(item)"
				v-for="(item, index) in list"
				:path="item.thumb.split('?').length <= 1  ? '' : item.thumb"
				:pathList=" item.thumb.split('?').length <= 1 ? item.thumb.split(',').slice(0, 4) : []"
				desc=""
				:name="item.name"
				:key="index"
				:showNum="false"
				:outLine="true"
				:disabled="true"
			></BenChatBox>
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
			list: [],
			listCopy: [],
			keys: ''
		};
	},
	onLoad() {
		this.getList();
	},
	methods: {
		changeSearch(){
			if(this.keys === '') {
				this.list = this.listCopy
				return
			}
			let real = this.list.filter(i => {
				return i.name.indexOf(this.keys) !== -1
			})
			this.list = real
		},
		async changes(item) {
			console.log(item);
			let { api_token, uid } = this.$store.state.WSURL;
			let data = {
				from: uid,
				session_id: `GRP-${item.id}`,
				api_token
			};
			let res = await this.$api.post(global.apiUrls.createdSession, data);
			console.log(res);
			if (res.data.code === '1') {
				let objCom = {
					id: res.data.data.session_id,
					obj: res.data.data
				};
				this.$store.commit('ADD_USER_SESSION_LIST', objCom);
				// 进入聊天页面
				let id = res.data.data.session_id;
				let group_id = res.data.data.group_id;
				uni.navigateTo({
					url: `/pages/addressBook/components/chatRealGroup/index?type=group&group_id=${group_id}&id=${id}`
				});
			}
		},
		async getList() {
			let { api_token, uid } = this.$store.state.WSURL;
			let form = {
				from: uid,
				api_token
			};
			let res = await this.$api.post(global.apiUrls.myGroupList, form);
			console.log(res);
			this.list = res.data.data.data;
			this.listCopy =  res.data.data.data;
		},
		toAdd() {
			uni.navigateTo({
				url: '/pages/addressBook/components/addfirends/index'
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
	left: 20rpx;
}
</style>
