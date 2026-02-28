<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-center align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class="text-bf fu-fs32 position-absolute left-40" @click="back_">取消</view>
					<view>{{ pageTitle }}</view>

					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40"><BenBtn @change="commit" title="完成" :disabled="flag ?  isDisabled() : flag" /></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-f9" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class="margin-left-24  margin-bottom-10">标签名字</view>
			<view class="height-100 bg-white">
				<input v-model="form.name" @input="changeName" class="height-100 bg-white line-height-100 padding-left-32 text-333 fu-fs32" type="text" placeholder="填写标签名字" />
			</view>
			<view class="margin-left-24 margin-top-10 margin-bottom-10">标签成员{{ userList.length > 0 ? `（${userList.length}）` : '' }}</view>
			<view class="height-100 bg-white flex align-center" @click="addMembers">
				<image :src="BASE_STATIC_URL + 'addtags.png'" class="width-40 height-40 margin-right-16 margin-left-32" mode="aspectFill"></image>
				<view class="fu-fs28" style="color: #58BE6B;">添加成员</view>
			</view>
		</view>

		<view v-if="userList.length > 0">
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
						<view class="list" v-for="(item1, index1) in item" :key="index1">
							<BenChatBox
								:path="item1.avatar"
								:title="item1.remark === '' ? item1.nickname : item1.remark"
								@change="changeInfo(item1)"
								:showNum="false"
								:isChat="false"
								:showNoChatNum="false"
								:disabled="true"
							/>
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
			flag: true,
			form: {
				from: '',
				api_token: '',
				name: ''
			},
			tagId: '',
			tagName: '',
			tagForm: {
				from: '',
				api_token: '',
				tag_id: '', // 标签id
				page: 1,
				size: 200
			},
			userList: [],
			indexlist: [],
			itemArr: [],
			pageTitle: '新建标签',
			tagPageForm:{}, // 来自成员页面的form数据
			hasCreatedTagName: [], // 已经创建的标签名集合
		};
	},
	computed:{

	},
	onLoad(options) {
		if (options) {
			this.form.name = options.name;
			this.tagName = options.name;
			this.tagId = options.id;
			this.tagForm.tag_id = options.id;
			this.pageTitle = options.type ? '设置标签' : '新建标签';
		}
		if (this.$store.state.WSURL) {
			this.getList();
			this.getAllTags()
		}
		// 接收到改变后的选中用户回来
		uni.$on('updateTag', (val) => {
			this.tagPageForm = {...val.form,is_del: 1}
			this.flag = this.isHasName()
			this.changeData(val.list)
		});
	},
	methods: {
		// 获取所有标签
		async getAllTags(){
			let { api_token, uid } = this.$store.state.WSURL;
			let data = {
				from: uid,
				api_token
			}
			let res = await this.$api.post(global.apiUrls.getMyallTags,data)
			console.log(res)
			this.hasCreatedTagName = res.data.data

		},
		// 处理按钮
		isDisabled(){
			let flag = true
			if(this.pageTitle === '新建标签' ) {
				// 新增
				if(this.userList.length <= 0) {
					flag = true
				} else {
					if(this.form.name !== '') {
						flag = false
					} else {
						flag = true
					}
				}
			} else {
				// 编辑
				if(this.tagName != this.form.name ) {
					// 标签名不同，仅更新标签名
					flag = false
					if(this.form.name === '') {
						flag = true
					}
				}
			}
			// 处理是否存在和已有标签重名
			let that = this
			let has =  this.hasCreatedTagName.find((val) => {
				return val.name === that.form.name
			})
			if(has) {
				 flag = true
			}
			return flag
		},


		// 判断是否重名
		isHasName() {
			let that = this
			let has =  this.hasCreatedTagName.find((val) => {
				return val.name === that.form.name
			})
			if(has) {
				// 在改变了成员后，名字和之前保持一致是可以保存的
				if(that.form.name === that.tagName) {
					return false
				}
				return true
			} else {
				return false
			}
		},
		// 名称输入，修复返回页面后，同名不做按钮置灰的bug
		changeName(val) {
			if(this.pageTitle === '设置标签') {
				this.flag = this.isHasName()
			}
		},
		// 获取标签下的用户
		async getList() {
			let { api_token, uid } = this.$store.state.WSURL;
			this.tagForm.from = uid;
			this.tagForm.api_token = api_token;
			let res = await this.$api.post(global.apiUrls.getTagUser, this.tagForm);
			console.log(res);
			if (res.data.code === '1') {
				this.changeData(res.data.data.data)
			}
		},
		// 处理数据
		changeData(val) {
			this.userList = val;
			// 拿到到已经在标签下的用户uid
			let hasInTag_ = [];
			val.map(k => {
				hasInTag_.push(k.uid);
			});
			this.hasInTag = hasInTag_;
			// 处理索引
			let indexlist = [];
			val.map(i => {
				indexlist.push(i.pinyin);
			});
			indexlist = Array.from(new Set(indexlist)); //去重
			this.indexList = indexlist;
			// 处理数据格式
			let itemArr = [];
			indexlist.map(i => {
				val.map(k => {
					if (i === k.pinyin) {
						itemArr.push([{ ...k }]);
					}
				});
			});
			this.itemArr = itemArr;
		},
		addMembers() {
			uni.setStorageSync('has_in_tag', this.hasInTag);
			uni.navigateTo({
				url: `/pages/addressBook/components/addMembers/index?id=${this.tagId}`
			});
		},
		async commit() {
			if(this.pageTitle === '新建标签') {
				let { api_token, uid } = this.$store.state.WSURL;
				this.form.from = uid;
				this.form.api_token = api_token;
				// 新增标签
				let res_ = await this.$api.post(global.apiUrls.addTags, this.form);
				// 新增成员
				this.tagPageForm.tag_id = res_.data.data.id
				let res = await this.$api.post(global.apiUrls.setUserInTag, this.tagPageForm);
				console.log(res)
				if (res.data.code === '1') {
					uni.navigateBack({
						delta: 1
					});
				}

			} else {
				let { api_token, uid } = this.$store.state.WSURL;
				this.form.from = uid;
				this.form.api_token = api_token;
				// 保存标签名
				let res_ = await this.$api.post(global.apiUrls.addTags, {...this.form,id:this.tagId});
				if(this.flag) {
					if (res_.data.code === '1') {
						uni.navigateBack({
							delta: 1
						});
					}
					return
				}
				// 保存标签成员
				let res = await this.$api.post(global.apiUrls.setUserInTag, this.tagPageForm);
				console.log(res)
				if (res.data.code === '1') {
					uni.navigateBack({
						delta: 1
					});
				}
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
