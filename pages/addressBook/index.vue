<template>
    <view>
        <fuMask :show="showSort" @click="showSort = false" />
        <BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
            <template>
                <view
                    class="fu-fs36 text-333 text-weight-500 flex justify-center align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20 position-relative">
                    <view class="">通讯录</view>
                    <view class="flex align-center position-absolute right-40">
                        <image src="@/static/my/tong-s-icon.png" class="width-40 height-40 margin-right-32"
                            @click="toSearch"></image>
                        <image src="@/static/home/add-icon.png" class="width-40 height-40" @click="showSort = true">
                        </image>
                    </view>
                    <BenDialogBox v-if="showSort" @change="changeDialog" />
                </view>
            </template>
        </BenNavigation>
        <view :style="{ paddingTop: 98 + StatusBar + 'rpx' }" class="padding-bottom-24"></view>
        <!-- demo -->
        <u-index-list :indexList="indexList">
            <view slot="header" class="list">
                <BenChatBox @change="changeNew" path="../../static/c1.png" :showNum="false" :isChat="false"
                    :disabled="true" :value="backBottomNums.friend" />
                <BenChatBox @change="intoGroup" title="入群验证" path="../../static/c2.png" :showNum="false" :isChat="false"
                    :disabled="true" :value="backBottomNums.group" />
                <BenChatBox @change="chatGroup" title="群聊" path="../../static/c3.png" :showNum="false" :isChat="false"
                    :disabled="true" :showNoChatNum="false" />
                <!-- <BenChatBox @change="addTags" title="标签" path="../../static/c4.png" :showNum="false" :isChat="false" :disabled="true" :showNoChatNum="false" /> -->
                <BenChatBox @change="groupMess" title="群发消息" path="../../static/c5.png" :showNum="false" :isChat="false"
                    :showBorder="false" :disabled="true" :showNoChatNum="false" />
            </view>
            <template v-for="(item, index) in getList">
                <!-- #ifdef APP-NVUE -->
                <u-index-anchor :text="indexList[index]" :key="index" class="height-50 fu-fs36"></u-index-anchor>
                <!-- #endif -->
                <u-index-item :key="index">
                    <!-- #ifndef APP-NVUE -->
                    <u-index-anchor :text="indexList[index]" class="height-50 fu-fs36"></u-index-anchor>
                    <!-- #endif -->
                    <view class="list" v-for="(item1, index1) in item" :key="index1">
                        <BenChatBox :path="item1.avatar" :title="item1.remark === '' ? item1.nickname : item1.remark"
                            @change="changeInfo(item1)" :showNum="false" :isChat="false" :showNoChatNum="false"
                            :disabled="true" />
                    </view>
                </u-index-item>
            </template>
            <view slot="footer" class="u-safe-area-inset--bottom">
                <text class="list__footer">共{{ userList.length }}位好友</text>
            </view>
        </u-index-list>
    </view>
</template>

<script>
    // import img from '@/static/imgs.png';
    import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
    import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
    import BenDialogBox from '@/components/ben-dialogBox/index.vue';
    import fuMask from '@/components/fu-mask/fu-mask.vue';
    export default {
        components: {
            BenNavigation,
            BenChatBox,
            BenDialogBox,
            fuMask
        },
        onHide() {
            this.showSort = false;
        },
        onShow() {
            if (this.$store.state.WSURL) {
                this.getListNum();
            }
        },
        data() {
            return {
                itemArr: [],
                userList: [], // 用户列表
                // img,
                showSort: false,
                indexList: [],
                form: {
                    from: '',
                    api_token: '',
                    size: 200,
                    page: 1
                }
            };
        },
        computed: {
            backBottomNums() {
                console.log(this.$store.state.bookMessageNum)
                let {
                    friend,
                    group
                } = this.$store.state.bookMessageNum

                let a = friend + group
                if (a <= 0) {
                    // uni.removeTabBarBadge({
                    //     index: 1
                    // })
                } else {
                    // uni.setTabBarBadge({
                    //     index: 1,
                    //     text: a.toString()
                    // })
                }
                return this.$store.state.bookMessageNum
            },
            getList() {
                // let data = this.$store.state.WSURL;
                // this.form.from = data.uid;
                // this.form.api_token = data.api_token;
                // let res = await this.$api.post(global.apiUrls.getMyFriends, this.form);
                // console.log(res);
                let dataList = this.$store.state.myFriendsList;
                this.userList = dataList;
                // 处理数据格式
                this.formatterUserList(dataList);
                return this.itemArr;
            },
            // getNums(){
            // 	let str = this.$store.state.bookMessageNum
            // 	return str
            // }
        },
        methods: {
            //	获取申请好友信息数量
            async getListNum() {
                let {
                    api_token,
                    uid
                } = this.$store.state.WSURL;
                let form = {
                    from: uid,
                    api_token
                };
                // getSysNum getApplyToFriends
                let res = await this.$api.post(global.apiUrls.getSysNum, form);
                console.log(res);
                if (res.data.code === '1') {
                    console.log(res);
                    let objDatas = {
                        friend: res.data.data.friend,
                        group: res.data.data.group,
                    }
                    this.$store.commit('SET_BOOK_MESSAGE_NUM', objDatas)
                    return
                    let arr = res.data.data.data.filter(i => {
                        return i.status === 0 && i.flow !== 'out';
                    });
                    arr.length > 0 &&
                        arr.map(i => {
                            i.chat_to_id = i.to_id;
                            i.chat_from_id = i.from_id;
                        });
                    this.$store.state.newFriendsNum = arr;
                }
            },
            groupMess() {
                uni.navigateTo({
                    url: '/pages/addressBook/components/groupIndexList/index'
                });
            },
            changeInfo(val) {
                uni.navigateTo({
                    url: `/pages/addressBook/components/chatUserInfo/index?id=${val.uid}`
                });
            },
            // 弹窗点击
            changeDialog(val) {
                if (val === '发起群聊') {
                    uni.navigateTo({
                        url: '/pages/addressBook/components/createdGroup/index'
                    });
                }
                if (val === '添加好友') {
                    uni.navigateTo({
                        url: '/pages/addressBook/components/addfirends/index'
                    });
                }
                if (val === '扫一扫') {
                    uni.scanCode({
                        success: function(res) {
                            console.log(res);
                            // 个人
                            if (
                                res.result.split('?')[0] ==
                                '/pages/addressBook/components/chatUserInfo/index' ||
                                res.result.split('?')[0] ==
                                '/pages/addressBook/components/groupCodePage/index'
                            ) {
                                uni.navigateTo({
                                    url: res.result
                                });
                            } else {
                                this.$message.info('二维码错误');
                            }
                        },
                        fail: function(err) {
                            this.$message.info('二维码错误');
                        }
                    });
                }
                this.showSort = false;
            },
            toSearch() {
                uni.navigateTo({
                    url: '/pages/usePack/details/serachDetail'
                });
            },
            // 新的朋友
            changeNew() {
                uni.navigateTo({
                    url: '/pages/addressBook/components/newFirends/index'
                });
            },
            // 入群验证
            intoGroup() {
                uni.navigateTo({
                    url: '/pages/addressBook/components/intoGroup/index'
                });
            },
            // 群聊
            chatGroup() {
                uni.navigateTo({
                    url: '/pages/addressBook/components/chatGroup/index'
                });
            },
            // 标签
            addTags() {
                uni.navigateTo({
                    url: '/pages/addressBook/components/tagsPage/index'
                });
            }
        }
    };
</script>

<style lang="scss">
    .list {
        &__item {
            @include flex;
            padding: 6px 12px;
            align-items: center;

            &__avatar {
                height: 35px;
                width: 35px;
                border-radius: 3px;
            }

            &__user-name {
                font-size: 16px;
                margin-left: 10px;
                color: $u-main-color;
            }
        }

        &__footer {
            color: $u-tips-color;
            font-size: 14px;
            text-align: center;
            margin: 15px 0;
        }
    }

    uni-view[data-v-aecf76f2],
    uni-scroll-view[data-v-aecf76f2],
    uni-swiper-item[data-v-aecf76f2] {
        max-height: 100% !important;
    }

    .u-safe-area-inset--bottom {
        margin-top: 40rpx;
        margin-bottom: 40rpx;
        text-align: center;
    }

    .list-cell {
        box-sizing: border-box;
        width: 100% !important;
        overflow: hidden;
        color: #323233;
        font-size: 14px;
        background-color: #fff;
    }

    .u-swipe-action-item {
        width: 100% !important;
    }

    .u-index-anchor[data-v-1ea0d7b2] {
        z-index: 100 !important;
    }

    .u-index-list__letter {
        z-index: 300 !important;
    }

    // .u-index-anchor {
    // 	z-index: 200 !important;
    // }

    .navrightcity {
        position: fixed;
        float: right;
        top: 50%;
        transform: translateY(-50%);
        right: 0;
        width: 35px;
        z-index: 1110;
        text-align: center;
        font-size: 12px;

        .nav-item {
            height: 16px;
            height: 2.8vh;
            color: #000;
        }

        .nav-letter {
            width: 15px;
            margin-left: 15px;
        }

        .spell-active {
            color: #000;
        }
    }
</style>