<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view>添加成员</view>
					<view></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40"><BenBtn @change="commit" :disabled="isHasInTags" title="完成" /></view>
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
						<view class="list flex align-center" v-for="(item1, index1) in item" :key="index1">
							<image @click="checkConfig(false, item1)" v-if="item1.isCkeck" :src="BASE_STATIC_URL + 'checked.png'" class="width-30 height-30"></image>
							<image @click="checkConfig(true, item1)" v-else :src="BASE_STATIC_URL + 'checkno.png'" class="width-30 height-30"></image>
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
				tag_id: '' // 标签id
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
		},
		// 是否和已有用户一致
		isHasInTags() {
			let flag = true;
			let arr = [];
			this.itemArr.map(i => {
				i.map(u => {
					if (u.isCkeck) {
						arr.push(u.uid);
					}
				});
			});
			// 判断两个数组是否一致
			if (arr.toString() === this.hasInTagList.toString()) {
				flag = true;
			}
			// 不一致需要判断是否有选中的用户
			if (arr.toString() !== this.hasInTagList.toString()) {
				flag = false;
				if (arr.length > 0) {
					flag = false;
				} else {
					flag = true;
				}
			}
			return flag;
		}
	},
	onLoad(options) {
		if (options) {
			this.tagForm.tag_id = options.id;
		}
	},
	onShow() {
		let data = uni.getStorageSync('has_in_tag');
		console.log(data);
		this.hasInTagList = data;
		if (this.$store.state.WSURL) {
			this.getList();
		}
	},
	methods: {
		// 添加至标签
		async commit() {
			let data = this.$store.state.WSURL;
			this.tagForm.from = data.uid;
			this.tagForm.api_token = data.api_token;
			// 取出选中好友
			let arr = [];
			this.itemArr.map(i => {
				i.map(u => {
					if (u.isCkeck) {
						arr.push(u.uid);
					}
				});
			});
			this.tagForm.to = arr.join(',');
			// 拿到选中的数据
			let useData = JSON.parse(JSON.stringify(this.itemArr));
			let useDataReal = [];
			useData.map(i => {
				i.map(k => {
					if (k.isCkeck) {
						useDataReal.push(k);
					}
				});
			});
			let useForm = {
				list: useDataReal,
				form: this.tagForm
			};
			uni.$emit('updateTag', useForm);
			uni.navigateBack({
				delta: 1
			});
		},
		// 选中好友
		checkConfig(flag, val) {
			this.itemArr.map(i => {
				i.map(u => {
					console.log(u);
					if (val.uid === u.uid) {
						u.isCkeck = flag;
					}
				});
			});
		},
		// 搜索
		search() {
			if (this.keywords === '') {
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
			let data = this.$store.state.WSURL;
			this.form.from = data.uid;
			this.form.api_token = data.api_token;
			let res = await this.$api.post(global.apiUrls.getMyFriends, this.form);
			console.log(res);
			let indexlist = [];
			if (res.data.code === '1') {
				res.data.data.data.map(i => {
					// 处理选中状态
					if (this.hasInTagList.indexOf(i.uid) !== -1) {
						i.isCkeck = true;
					} else {
						i.isCkeck = false;
					}
				});
				this.userList = res.data.data.data;
				// 处理索引
				res.data.data.data.map(i => {
					indexlist.push(i.pinyin);
				});
				indexlist = Array.from(new Set(indexlist)); //去重
				this.indexList = indexlist;
				this.indexListCopy = indexlist;
				// 处理格式
				let itemArr = [];
				indexlist.map(i => {
					res.data.data.data.map(k => {
						if (i === k.pinyin) {
							itemArr.push([{ ...k }]);
						}
					});
				});
				this.itemArr = itemArr;
				this.itemArrCopy = itemArr;
			}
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
