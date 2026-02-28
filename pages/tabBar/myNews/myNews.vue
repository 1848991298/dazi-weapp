<template>
  <page-body :is-tabbar="true" page-path="/pages/tabBar/myNews/myNews">
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex align-stretch benben-position-layout flex myNews_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex align-center justify-between flex-sub myNews_fd0_0_ijjj'>
          <view class='flex align-center myNews_fd0_0_c0_ijjj'>
          </view>
          <view class='flex align-center'>
            <text class='myNews_fd0_0_c1_c0_ijjj'>{{$t('消息')}}</text>
          </view>
          <view class='flex align-center myNews_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->


      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-direction align-stretch'>
          <template>
            <view class='flex flex-wrap align-start myNews_fd1_0_c0_ijjj' @tap.stop="goListFunc(1)">
              <view class='flex flex-wrap align-center myNews_fd1_0_c0_c0_ijjj'>
                <image class='myNews_fd1_0_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"361.png"'></image>
                <!-- <image class='myNews_fd1_0_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"360.png"'
                  v-if=" item.msg_type=='2'"></image> -->
                <benben-message-num class='myNews_fd1_0_c0_c0_c1_ijjj' :message-num="article.num" size='20' color='#fff'
                  background-color='red'>
                </benben-message-num>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch flex-sub myNews_fd1_0_c0_c1_ijjj'>
                <view class='flex flex-wrap align-center myNews_fd1_0_c0_c1_c0_ijjj'>
                  <text class='flex-sub myNews_fd1_0_c0_c1_c0_c0_ijjj'>{{article.name}}</text>
                  <text class='myNews_fd1_0_c0_c1_c0_c1_ijjj'>{{article.new_msg && article.new_msg[0] && article.new_msg[0].create_time}}</text>
                </view>
                <text class='myNews_fd1_0_c0_c1_c1_ijjj'>{{article.new_msg && article.new_msg[0] && article.new_msg[0].content || '暂无'}}</text>
              </view>
            </view>
          </template>

        </view>
        <view class='flex flex-direction align-stretch'>
          <template>
            <view class='flex flex-wrap align-start myNews_fd1_0_c0_ijjj' @tap.stop="goListFunc(2)">
              <view class='flex flex-wrap align-center myNews_fd1_0_c0_c0_ijjj'>
                <image class='myNews_fd1_0_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"360.png"'></image>
                <!-- <image class='myNews_fd1_0_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"360.png"'
                  v-if=" item.msg_type=='2'"></image> -->
                <benben-message-num class='myNews_fd1_0_c0_c0_c1_ijjj' :message-num="message.num" size='20' color='#fff'
                  background-color='red'>
                </benben-message-num>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch flex-sub myNews_fd1_0_c0_c1_ijjj'>
                <view class='flex flex-wrap align-center myNews_fd1_0_c0_c1_c0_ijjj'>
                  <text class='flex-sub myNews_fd1_0_c0_c1_c0_c0_ijjj'>{{message.name}}</text>
                  <text class='myNews_fd1_0_c0_c1_c0_c1_ijjj'>{{message.new_msg && message.new_msg[0] && message.new_msg[0].create_time}}</text>
                </view>
                <text class='myNews_fd1_0_c0_c1_c1_ijjj'>{{message.new_msg && message.new_msg[0] && message.new_msg[0].content || '暂无'}}</text>
              </view>
            </view>
          </template>

        </view>
        <!-- <view class='flex flex-direction align-stretch'>
          <template v-for='(item,key0) in chatList'>
            <view class='flex flex-wrap align-start myNews_fd1_1_c0_ijjj' @tap.stop="getChatMessageFunc(item.store_id)"
              :key='key0'>
              <view class='flex flex-wrap align-center myNews_fd1_0_c0_c0_ijjj'>
                <image class='myNews_fd1_0_c0_c0_c0_ijjj' mode="aspectFit" :src='item.head_img'></image>
                <benben-message-num class='myNews_fd1_0_c0_c0_c1_ijjj' :message-num="item.user_noread" size='20'
                  color='#fff' background-color='red'>
                </benben-message-num>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch flex-sub myNews_fd1_0_c0_c1_ijjj'>
                <view class='flex flex-wrap align-center myNews_fd1_0_c0_c1_c0_ijjj'>
                  <text class='flex-sub myNews_fd1_0_c0_c1_c0_c0_ijjj'>{{item.nickname}}</text>
                  <text class='myNews_fd1_0_c0_c1_c0_c1_ijjj'>{{item.create_time}}</text>
                </view>
                <text class='myNews_fd1_0_c0_c1_c1_ijjj'>{{item.content}}</text>
              </view>
            </view>
          </template>

        </view> -->
        <BenChatBox v-for="(item, index) in $store.state.sessionUserList" :value="item.noread"
          :timeText="timeFrom_(item.update_time, 'yyyy-mm-dd', timeNow)" :desc="item.content"
          :at_user_list="item.at_user_list" :key="item.session_id" :sessionId="item.session_id" :top="item.is_top"
          :showJY="changeJy(item)" :path="item.groupInfo ? item.groupInfo.thumb : item.userInfo.avatar"
          :pathList="item.groupInfo && item.groupInfo.thumb.split('?').length <= 1 ? item.groupInfo.thumb.split(',').slice(0, 4) : []"
          :name="item.groupInfo ? item.groupInfo.name : item.remark || item.userInfo.nickname" :info="item.userInfo"
          @changeIndex1="changeIndex1" @changeIndex0="changeIndex0" @change="
          		changeChat(
          			item.group_id !== 0 && item.groupInfo ? 'group' : 'one',
          			item.groupInfo ? item.groupInfo.name : item.remark || item.userInfo.nickname,
          			item.session_id,
          			item.to,
          			item.is_top,
          			item,
          			item.group_id
          		)
          	" />
        </block>
      </view>




    </view>
  </page-body>
</template>
<script>
  import {
    validate
  } from '@/common/utils/validate.js'
  import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
  import timeFrom from '@/common/function/timeFrom.js';

  export default {
    components: {
      BenChatBox
    },


    data() {
      return {
        "dataList": [],
        "chatList": [],
        /** chat_url【客服链接】 **/
        "chatMessage": {
          "chat_url": ""
        },
        message: {},
        article: {},
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {

    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      this.timeNow = new Date().getTime();
      this.getMessageListFunc()
      // this.getChatFunc()
    },
    onHide() {


    },
    onResize() {

    },
    onPullDownRefresh() {
      this.getMessageListFunc()
      // this.getChatFunc()
    },
    onReachBottom(e) {

    },
    onPageScroll(e) {

    },
    methods: {
      changeJy(val) {
        let data = this.$store.state.messageStop
        console.log(data);
        if (val.group_id > 0) {
          // 群
          if (this.$store.state.messageStop.group_id && this.$store.state.messageStop.group_id.indexOf(
              String(val
                .group_id)) == -1) {
            return false
          } else {
            return true
          }
        } else {
          // 单
          if (this.$store.state.messageStop.chat_from_id && this.$store.state.messageStop.chat_from_id
            .indexOf(
              String(val.userInfo.id)) == -1) {
            return false
          } else {
            return true
          }
        }

      },
      // 置顶/取消置顶
      async changeIndex0(val) {
        console.log("要操作啦", val)
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let form = {
          from: uid,
          session_id: val.sessionId,
          api_token,
          is_top: val.type
        };
        let res = await this.$api.post(global.apiUrls.topSessionList, form);
        console.log("哒哒哒哒哒", res);
        if (res.data.code === '1') {
          this.$store.dispatch('setMySessionLsit', this.$store.state.WSURL);
        }
      },
      // 删除会话
      async changeIndex1(val) {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let form = {
          from: uid,
          session_id: val,
          api_token
        };
        let res = await this.$api.post(global.apiUrls.delSessionList, form);
        console.log(res);
        if (res.data.code === '1') {
          this.$store.commit('UPDATE_SESSION_USER_LIST', val);
          let formDel = {
            from: uid,
            session_id: val,
            api_token
          };
          this.$api.post(global.apiUrls.clearUserMessage, formDel).then(delRes => {
            if (val.split('C2C-').length <= 1) {
              // 群聊
              this.$store.commit('CLEAR_MESSAHE_GROUP', val.split('GRP-')[1]);
            } else {
              // 单聊
              this.$store.commit('CLEAR_MESSAHE_USER', val.split('C2C-')[1]);
            }
          })
        }
      },
      // 跳转
      changeChat(type, name, id, to, isTop, items, group_id) {
        console.log(99999999999999, items);
        if (type === 'one') {
          uni.setStorageSync('get_zhuan_info', items);
          let uid = ''
          let index = items.userInfo.uid.indexOf('-');
          uid = index !== -1 ? items.userInfo.uid.substring(index + 1) : '';
          // 单聊
          uni.navigateTo({
            url: `/pages/addressBook/components/chatReal/index?type=${type}&name=${name}&id=${id}&to=${to}&isTop=${isTop}&user_id=${items.userInfo.id}&uid=${uid}&lid=${items.userInfo.lid}&isHongniang=${items.userInfo.auth}&daren_id=${items.userInfo.expert_id}`
          });
        } else {
          // 群聊
          uni.navigateTo({
            url: `/pages/addressBook/components/chatRealGroup/index?type=${type}&group_id=${group_id}&id=${id}&isHongniang=${items.userInfo.auth}&daren_id=${items.userInfo.expert_id}`
          });
        }
      },
      timeFrom_(a, b, c) {
        return timeFrom(new Date(a).getTime(), b, c);
      },

      //跳转页面
      goListFunc(type) {
        if (type == '1') {
          this.$urouter.navigateTo(`/pages/grzx/platformAnnouncement/platformAnnouncement`);
        } else if (type == '2') {
          this.$urouter.navigateTo(`/pages/grzx/systermMessage/systermMessage`);
        }
      },
      //获取聊天列表
      async getChatFunc() {
        //请求方法
        //数据验证


        let datachatList = await this.$api.post(global.apiUrls.post649aa4a3eba00, {

        });

        if (datachatList.data.code != 1) {
          this.$message.info(datachatList.data.msg);
          return
        }
        let infochatList = datachatList.data;
        this.chatList = infochatList.data

      },
      //获取客服链接
      async getChatMessageFunc(store_id) {
        //请求方法
        //数据验证


        let datachatMessage = await this.$api.get(global.apiUrls.post64897f6fd5486, {
          store_id: store_id
        });

        if (datachatMessage.data.code != 1) {
          this.$message.info(datachatMessage.data.msg);
          return
        }
        let infochatMessage = datachatMessage.data;
        this.chatMessage = infochatMessage.data

        this.dynamicJump(this.chatMessage.chat_url);
      },
      //系统消息-获取消息类型+最新消息
      async getMessageListFunc() {
        //请求方法
        //数据验证


        let datadataList = await this.$api.get(global.apiUrls.post6424235abdc3c, {

        });

        if (datadataList.data.code != 1) {
          this.$message.info(datadataList.data.msg);
          return
        }
        let infodataList = datadataList.data;
        this.article = infodataList.data.article
        this.message = infodataList.data.message[0]

      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #fff;
    background-size: 100% auto;

    .myNews_fd1_0_c0_ijjj {
      margin: 32rpx 32rpx 0rpx 32rpx;
    }

    .myNews_fd1_0_c0_c0_ijjj {
      position: relative;
    }

    .myNews_fd1_0_c0_c0_c0_ijjj {
      width: 90rpx;
      height: 90rpx;
      border-radius: 45rpx 45rpx 45rpx 45rpx;
    }

    .myNews_fd1_0_c0_c0_c1_ijjj {
      position: absolute;
      top: 0rpx;
      right: 0rpx;
    }

    .myNews_fd1_0_c0_c1_ijjj {
      margin: 0rpx 0rpx 0rpx 24rpx;
      padding: 0rpx 0rpx 32rpx 0rpx;
      border-bottom: 1px solid rgba(238, 238, 238, 1);
    }

    .myNews_fd1_0_c0_c1_c0_ijjj {
      margin: 0rpx 0rpx 17rpx 0rpx;
    }

    .myNews_fd1_0_c0_c1_c0_c0_ijjj {
      line-height: 40rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #333333;
      -webkit-line-clamp: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
    }

    .myNews_fd1_0_c0_c1_c0_c1_ijjj {
      line-height: 28rpx;
      font-size: 24rpx;
      font-weight: 400;
      color: #BFBFBF;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .myNews_fd1_0_c0_c1_c1_ijjj {
      line-height: 33rpx;
      font-size: 24rpx;
      font-weight: 400;
      color: #999999;
      -webkit-line-clamp: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-box-orient: vertical;
    }

    .myNews_fd1_1_c0_ijjj {
      margin: 32rpx 032rpx 0rpx 32rpx;
    }

    .myNews_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .myNews_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;
        line-height: 88rpx;

        .myNews_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 500;
          color: #333;
        }
      }
    }

    .myNews_fd0_0_c0_ijjj {
      width: 180rpx;
    }
  }
</style>
