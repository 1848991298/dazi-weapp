<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-center align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class="text-bf fu-fs32 position-absolute left-40" @click="back_">取消</view>
					<view>标签</view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40"><BenBtn @change="back" title="确定" /></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-f9 padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class=" bg-white flex align-center">
				<view class="flex flex-wrap  margin-top-16 padding-right-10 padding-left-10">
					<view @click="clearTag(item)" v-for="(item, index) in hasNames" :key="index" class="padd_ margin-right-16 margin-bottom-16">{{ item }}</view>
				</view>
			</view>
		</view>

		<view class="padding-right-10 padding-left-10 padding-top-32">
			<view class="flex flex-wrap">
				<view
					v-for="(item, index) in list"
					:key="index"
					class="padd_ margin-right-16 margin-bottom-16"
					@click="tapTag(item)"
					:style="{
						color: item.name === '+ 新增标签' ? '#aaa' : hasNames.indexOf(item.name) !== -1 ? 'rgb(88, 190, 107, 1)' : '#aaa',
						background: item.name === '+ 新增标签' ? '#eee' : hasNames.indexOf(item.name) !== -1 ? 'rgb(88, 190, 107, .1)' : '#f2f2f2'
					}"
				>
					{{ item.name }}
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
			form: {
				from: '',
				api_token: '',
				keyword: '' // 关键字
			},
			list: [],
			hasNames: [], // 已有标签
			newSet: [], // 新添加的标签
			delSet: [], // 移除的标签
			userId: '',
			hasNamesCopy: []
		};
	},
	onShow() {
		if (this.$store.state.WSURL) {
			this.getList();
		}
	},
	onLoad(options) {
		if (options) {
			this.hasNames = options.names.split(',');
			this.hasNamesCopy = options.names.split(',');
			this.userId = options.id;
		}
	},
	methods: {
		clearTag(val) {
			if(this.hasNamesCopy.indexOf(val) !== -1) {
				// 记录 曾经有的签名又被删除了
				this.delSet.push(val)
			}
			let real = this.hasNames.filter(i => {
				return i !== val;
			});
			this.hasNames = real;
		},
		tapTag(val) {
			if(this.hasNames.indexOf(val.name) !== -1) return
			if (val.name === '+ 新增标签') {
				uni.navigateTo({
					url: '/pages/addressBook/components/addTags/index'
				});
				return;
			}
			console.log(val);
			this.hasNames.push(val.name);
			this.newSet.push(val);
		},
		async getList() {
			let { api_token, uid } = this.$store.state.WSURL;
			this.form = {
				from: uid,
				api_token
			};
			let res = await this.$api.post(global.apiUrls.getAllTags, this.form);
			console.log(res);
			if (res.data.code === '1') {
				res.data.data.push({
					id: -1,
					name: '+ 新增标签'
				});
				this.list = res.data.data;
			}
		},
		async back() {
			// 新增标签
			if (this.newSet.length > 0) {
				uni.showLoading({
					title: '标签保存中'
				});
				let { api_token, uid } = this.$store.state.WSURL;
				let form = {
					from: uid,
					api_token,
					to: this.userId,
					tag_id: this.newSet.map(i => i.id).toString(),
					type: 2
				};
				let res = await this.$api.post(global.apiUrls.setTagInUser, form);
				console.log(res);
				if (res.data.code === '1') {
					uni.hideLoading();
					uni.navigateBack();
				} else {
					uni.hideLoading();
					this.$message.error(res.data.msg);
					setTimeout(() => {
						uni.navigateBack();
					}, 500);
				}
				return;
			}
			// 保存标签
			if(this.delSet.length > 0) {
				console.log(this.delSet)
				return
			}
			uni.navigateBack();
		}
	}
};
</script>

<style>
.padd_ {
	padding: 10rpx;
	border-radius: 12rpx;
	background-color: rgb(88, 190, 107, 0.1);
	width: fit-content;
	color: rgb(88, 190, 107, 1);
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
</style>
