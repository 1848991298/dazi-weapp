<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view @click="back_" class="text-bf fu-fs32 text-weight-500 width-90">取消</view>
					<view class="text-333 fu-fs36 text-weight-500">群发</view>
					<view class="width-90"></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class="height-100 bg-white padding-right-32 padding-left-32">
				<input v-model="keywords" @input="search" class="icons_ height-100 bg-white line-height-100 padding-left-52 text-333 fu-fs32 border-bottom" type="text" />
			</view>
		</view>
		<view class="padding-bottom-100 padding-right-32 padding-left-32">
			<u-index-list :indexList="indexList">
				<template v-for="(item, index) in itemArr">
					<!-- #ifdef APP-NVUE -->
					<u-index-anchor :text="indexList[index]" :key="index" class="height-50 fu-fs36"></u-index-anchor>
					<!-- #endif -->
					<u-index-item :key="index">
						<!-- #ifndef APP-NVUE -->
						<u-index-anchor :text="indexList[index]" class="height-50 fu-fs36"></u-index-anchor>
						<!-- #endif -->
						<view class="list flex align-center" v-for="(item1, index1) in item" :key="index1" @click="checkConfig(false,item1)">
							<image  v-if="item1.isCkeck" :src="BASE_STATIC_URL + 'checked.png'" class="width-30 height-30"></image>
							<image v-else :src="BASE_STATIC_URL + 'checkno.png'" class="width-30 height-30"></image>
							<view style="flex: 1;">
								<BenChatBox
									:path="item1.avatar"
									:title="item1.remark === '' ? item1.nickname : item1.remark"
									:showNum="false"
									:isChat="false"
									:showNoChatNum="false"
									:disabled="true"
								/>
							</view>
						</view>
					</u-index-item>
				</template>
			</u-index-list>
		</view>
		<view class="width-750 height-100 bg-f9 flex justify-between align-center padding-left-32 padding-right-32 p_">
			<view class="">已选{{ mapChecked.length }}人</view>
			<BenBtn @change="next" title="下一步" :disabled="mapChecked.length <= 0"></BenBtn>
		</view>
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
			keywords: '',
			itemArr: [],
			userList: [], // 用户列表
			indexList: [],
			itemArrCopy: [],
			indexListCopy: [],
			// IMGS,
			pageTitle: '设置群管理'
		};
	},
	computed: {
		
		mapChecked() {
			let arr = [];
			this.itemArr.map(i => {
				i.map(u => {
					if (u.isCkeck) {
						arr.push(u);
					}
				});
			});
			return arr;
		}
	},
	onLoad(){
		this.getList()
	},
	methods: {
		getList() {
			let dataList = this.$store.state.myFriendsList;
			dataList.map(i => {
				i.isCkeck = false;
			});
			this.userList = dataList;
			// 处理数据格式
			this.formatterUserList(dataList);
			this.itemArrCopy = this.itemArr;
			this.indexListCopy = this.indexList;
		},
		// 选中好友
		checkConfig(flag, val) {
			console.log(val)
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
				this.itemArr = this.itemArrCopy;
				this.indexList = this.indexListCopy;
				return;
			}
			// 处理搜索的数据格式
			let arrs = this.userList.filter(i => {
				return i.nickname.indexOf(this.keywords) !== -1 ||  i.remark.indexOf(this.keywords) !== -1
			})
			// 处理数据格式
			this.formatterUserList(arrs);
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
