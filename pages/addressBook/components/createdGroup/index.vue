<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view @click="back_" class="text-999 width-90">取消</view>
					<view>选择好友</view>
					<view class="width-90"></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40"><BenBtn @change="commit" :disabled="isDisabled<= 0 " title="确定" /></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class="height-100 bg-white padding-right-32 padding-left-32">
				<input v-model="keywords" @input="search" class="icons_ height-100 bg-white line-height-100 padding-left-52 text-333 fu-fs32 border-bottom" type="text" />
			</view>
		</view>

		<view class="padding-right-32 padding-left-32">
			<!-- demo -->
			<u-index-list :indexList="indexList">
				<template v-for="(item, index) in itemArr">
					<!-- #ifdef APP-NVUE -->
					<u-index-anchor :text="indexList[index]" :key="index" class="height-50 fu-fs36"></u-index-anchor>
					<!-- #endif -->
					<u-index-item :key="index">
						<!-- #ifndef APP-NVUE -->
						<u-index-anchor :text="indexList[index]" class="height-50 fu-fs36"></u-index-anchor>
						<!-- #endif -->
						<view class="list flex align-center" v-for="(item1, index1) in item" :key="index1" @click="checkConfig(false, item1)">
							<image v-if="item1.isCkeck" :src="BASE_STATIC_URL + 'checked.png'" class="width-30 height-30"></image>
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
			keywords: '', // 关键字
			itemArr: [],
			userList: [], // 用户列表
			showSort: false,
			indexList: [],
			form: {
				from: '',
				api_token: '',
				size: 15,
				page: 1
			},
			itemArrCopy: [],
			indexListCopy: [],
			tagForm: {
				from: '',
				api_token: '',
				to: '', // 好友UID 【多个逗号隔开】
				tag_id: '', // 标签id
				touid: ''
			},
			hasInTagList: [] // 已在标签内的用户uid
		};
	},
	computed: {
		// 没有任何好友选中，按钮置灰
		isDisabled() {
			let arr = [];
			this.itemArr.map(i => {
				i.map(u => {
					if (u.isCkeck) {
						arr.push(u);
					}
				});
			});
			return arr.length;
		}
	},
	onShow() {
		if (this.$store.state.WSURL) {
			this.getList();
		}
	},
	methods: {
		// 确认发起群聊
		async commit() {
			uni.showLoading({
				title: '正在发起群聊'
			});
			let data = this.$store.state.WSURL;
			// 取出选中好友
			let arr = [];
			this.itemArr.map(i => {
				i.map(u => {
					if (u.isCkeck) {
						arr.push(u.uid);
					}
				});
			});
			// TODO 处理代码
			let obj = {
				from: data.uid,
				api_token: data.api_token,
				touid: arr.join(',')
			};
			let res = await this.$api.post(global.apiUrls.createdGroup, obj);
			console.log(res);
			if (res.data.code === '1') {
				uni.hideLoading();
				let obj = {
					groupInfo: {
						id: res.data.data.id,
						intro: res.data.data.intro,
						is_verify: res.data.data.is_verify,
						leader_chat_id: res.data.data.leader_chat_id,
						name: res.data.data.name,
						thumb: res.data.data.thumb
					},
					is_top: 0,
					content: '',
					noread: 0,
					session_id: `GRP-${res.data.data.id}`,
					group_id: res.data.data.id
				};
				this.$store.commit('ADD_SESSION_GROUP_LIST', obj);
				uni.redirectTo({
					url: `/pages/addressBook/components/chatRealGroup/index?type=group&group_id=${res.data.data.id}&id=GRP-${res.data.data.id}`
				});
			}
		},
		// 选中好友
		checkConfig(flag, val) {
			this.itemArr.map(i => {
				i.map(u => {
					console.log(u);
					if (val.uid === u.uid) {
						u.isCkeck = !u.isCkeck;
					}
				});
			});
		},
		// 搜索
		search() {
			if (this.keywords === '') {
				console.log(this.itemArrCopy);
				console.log(this.indexListCopy);
				// 重置
				this.itemArr = this.itemArrCopy;
				this.indexList = this.indexListCopy;
				return;
			}
			// 处理搜索的数据格式
			let arr = [];
			this.itemArr.map(i => {
				i.map(u => {
					if (u.nickname.indexOf(this.keywords) !== -1 || u.remark.indexOf(this.keywords) !== -1) {
						arr.push(i);
					}
				});
			});
			this.itemArr = arr;
			// 处理搜索后的索引
			let p = [];
			arr.map(i => {
				i.map(u => {
					p.push(u.pinyin);
				});
			});
			p = Array.from(new Set(p)); //去重
			this.indexList = p;
		},
		async getList() {
			let dataList = this.$store.state.myFriendsList;
			dataList.map(i => {
				// 处理选中状态
				if (this.hasInTagList.indexOf(i.uid) !== -1) {
					i.isCkeck = true;
				} else {
					i.isCkeck = false;
				}
			});
			this.userList = dataList;
			// 处理数据格式
			this.formatterUserList(dataList);
			this.itemArrCopy = this.itemArr;
			this.indexListCopy = this.indexList;
		}
	}
};
</script>

<style>
.icons_ {
	position: relative;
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
