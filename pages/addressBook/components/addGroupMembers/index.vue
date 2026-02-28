<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view @click="back_" class="text-999 width-80">取消</view>
					<view>{{ type == 1 ? '添加成员' : '删除成员' }}</view>
					<view class="width-80"></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40">
						<BenBtn @change="commit" :disabled="checkBtn() <= 0 ? true : false" title="完成" />
					</view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class="height-100 bg-white padding-right-32 padding-left-32">
				<input v-model="keywords" @input="search"
					class="icons_ height-100 bg-white line-height-100 padding-left-52 text-333 fu-fs32 border-bottom"
					type="text" />
			</view>
		</view>

		<view class="padding-right-32 padding-left-32">
			<view class="list flex align-center" v-for="(item1, index1) in listC" :key="index1">
				<image @click="checkConfig(false, item1)" v-if="item1.isCkeck" :src="BASE_STATIC_URL + 'checked.png'"
					class="width-30 height-30"></image>
				<image @click="checkConfig(true, item1)" v-else :src="BASE_STATIC_URL + 'checkno.png'"
					class="width-30 height-30"></image>
				<view style="flex: 1;">
					<BenChatBox :path="item1.avatar" :title="item1.remark === '' ? item1.nickname : item1.remark"
						:showNum="false" :isChat="false" :showNoChatNum="false" :disabled="true" />
				</view>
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
				keywords: '', // 关键字
				itemArr: [],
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
					group_id: '',
					source: 4
				},
				type: 1,
				allGroupMList: [],
				listC: [],
				listCCopy: [],
				role: 1, // 权限
			};
		},

		onLoad(options) {
			if (options) {
				this.tagForm.group_id = options.id;
				this.type = options.type;
				this.role = options.role
			}
		},
		async onShow() {
			if (this.$store.state.WSURL) {
				await this.getList();
			}
		},
		methods: {
			checkBtn() {
				let real = this.listC.filter(i => {
					return i.isCkeck;
				});
				return real.length;
			},
			// 添加/删除
			async commit() {
				let data = this.$store.state.WSURL;
				this.tagForm.from = data.uid;
				this.tagForm.api_token = data.api_token;
				// 取出选中好友
				let arr = [];
				this.listC.map(i => {
					if (i.isCkeck) {
						arr.push(i.uid);
					}
				});
				this.tagForm.to = arr.join(',');
				let res = null;
				if (this.type == 1) {
					// 添加
					res = await this.$api.post(global.apiUrls.intoGroups, this.tagForm);
				} else {
					// 删除
					res = await this.$api.post(global.apiUrls.outGroups, this.tagForm);
				}
				console.log(res);
				if (res.data.code === '1') {
					if (this.type !== 1) {
						uni.$emit('updateGroupInfo');
					}
					uni.navigateBack({
						delta: 1
					});
				}
			},
			// 选中好友
			checkConfig(flag, val) {
				let arr = this.listC;
				arr.map(i => {
					if (i.uid == val.uid) {
						i.isCkeck = flag;
					}
				});
				this.listC = arr;
				this.$forceUpdate();
			},
			// 搜索
			search() {
				if (this.keywords === '') {
					// 重置
					this.listC = this.listCCopy;
					return;
				}
				// 处理搜索的数据格式
				let arr = [];
				this.listC = this.listC.filter(item => {
					return item.nickname.indexOf(this.keywords) !== -1 || item.remark.indexOf(this.keywords) !== -
						1;
				});
			},

			async getList() {
				// 通讯录
				let dataList = this.$store.state.myFriendsList;
				// 群成员
				let strL = this.$store.state.groupMembersList
					.map(i => i.uid)
					.toString()
					.split(',');
				console.log(dataList);
				console.log(this.$store.state.groupMembersList);
				let reals = [];
				if (this.type == 1) {
					// 添加成员
					reals = dataList.filter(i => {
						return strL.indexOf(i.uid) === -1;
					});
				} else {
					// 删除成员
					reals = this.$store.state.groupMembersList.filter(i => {
						return i.role < Number(this.role);
					});
				}
				reals.map(item => {
					item.isCkeck = false;
				});
				this.listC = reals;
				this.listCCopy = reals;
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
