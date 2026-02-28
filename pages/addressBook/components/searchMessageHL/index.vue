<template>
	<view>
		<!-- 头部 start-->
		<view class="cu-custom bg-f9" :style="[{ height: CustomBar + 'px', paddingTop: StatusBar + 'px' }]">
			<view class="cu-bar bg-f9 fixed solid-bottom padding-right-24 padding-left-24 justify-between" :style="[{ height: CustomBar + 'px', paddingTop: StatusBar + 'px' }]">
				<view class="search-form round">
					<input
						class="search-input padding-right-24 padding-left-24 bg-white"
						confirm-type="search"
						type="text"
						v-model="listForm.name"
						:maxlength="50"
						:focus="true"
						:adjust-position="false"
						:hold-keyboard="false"
						placeholder="搜索"
						placeholder-class="placeholderStyle"
						@input="handleSearch"
						style="margin: 0;"
					/>
				</view>
				<view class="text-666 fu-fs32 margin-left-24" @click="back_">取消</view>
			</view>
		</view>
		<!-- 头部 end-->

		<!-- 搜索结果 -->
		<view class="padding-right-24 padding-left-24 padding-top-24 padding-bottom-24">
			<BenEmpty v-if="list.length <= 0" />
			<BenChatBox
				v-for="(item1, index) in list"
				:path="item1.from_user.avatar"
				:name="item1.from_user.nickname"
				:desc="item1.payload.text"
				:timeText="timeFrom_(item1.time)"
				@change="changeInfo(item1)"
				:showNum="false"
				:showNoChatNum="false"
				:disabled="true"
			/>
		</view>
	</view>
</template>

<script>
import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
import BenEmpty from '@/pages/addressBook/useComponents/ben-empty/ben-empty.vue';
import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
import {parseTime} from '@/common/utils/utils.js'
export default {
	data() {
		return {
			listForm: {
				name: '', // 项目名称
			},
			list: [], // 搜索结果
			listCopy: [],
			groupL: [],
			sL: [],
			sessionId: ''
		};
	},
	components: {
		BenEmpty,
		BenChatBox
	},
	onLoad(options) {
		if(options) {
			this.sessionId = options.sessionId
			// this.getList();
		}
	},
	methods: {
		timeFrom_(a) {
			return parseTime(a);
		},
		changeInfo(val){
			return
			console.log(val)
			if(val.name) {
				// 跳群
				uni.navigateTo({
					url: `/pages/addressBook/components/chatRealGroup/index?type=group&group_id=${val.id}&id=GRP-${val.id}`
				})
				return
			}
			// 跳单聊
			uni.navigateTo({
				url: `/pages/addressBook/components/chatReal/index?type=one&id=C2C-${val.uid}&to=${val.uid}&isTop=${0}`
			})
		},
		handleSearch() {
			console.log(this.listForm.name);
			if (this.listForm.name === '') {
				this.list = this.listCopy;
				return;
			}
			this.getList()
		},
		toDetail(id) {
			uni.navigateTo({
				url: `../details/project_detail?id=${id}`
			});
		},
		// 获取列表
		async getList() {
			let { api_token, uid } = this.$store.state.WSURL;
			let form = {
				from: uid,
				api_token,
				session_id: this.sessionId,
				keyword: this.listForm.name
			};
			let res = await this.$api.post(global.apiUrls.getMessageLists, form);
			console.log(res);
			this.list = res.data.data.messageList
			// this.groupL = res.data.data.data
			// this.sL = this.$store.state.myFriendsList
			// this.list = [...this.$store.state.myFriendsList, ...res.data.data.data];
			// console.log(this.list);
			// this.listCopy = this.list;
		}
	}
};
</script>

<style lang="scss">
.search_bg {
	// background: url($backUrl+'home/searchs_.png') no-repeat;
	background-size: cover;
}

.delIcon {
  // background: url($backUrl+'home/delSearch.png') no-repeat;
	background-size: cover;
}
</style>
