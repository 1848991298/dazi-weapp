<template>
  <view class="flex flex-column justify-between " style="height: 100vh;" @click.passive="changeOut_">
   <view class="flex benben-position-layout flex flex-wrap align-center searchResult_flex_0"
     :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx'}">
     <view class='flex flex-wrap align-center justify-between flex-sub searchResult_fd0_0'>
       <view class='flex flex-wrap align-center justify-center searchResult_fd0_0_c0'>
         <text class='fu-iconfont2  searchResult_fd0_0_c0_c0' @tap.stop="handleJumpDiy"
         data-type="back" data-url="1">&#xE794;</text>
         <text class='searchResult_fd0_0_c1_c0'>{{pageTitle}}</text>
       </view>
       <!-- <view class='flex flex-wrap align-stretch justify-center'>
         <text class='searchResult_fd0_0_c1_c0'>{{pageTitle}}</text>
       </view> -->
       <view class='flex flex-wrap align-center searchResult_fd0_0_c0'>
         <image class='head_img' mode="aspectFit" :src='STATIC_URL+"414.png"' v-if="status==3 || status==4 || status==5" @tap.stop="call"></image>
         <image class='head_img' mode="aspectFit" :src='STATIC_URL+"415.png"' @tap.stop="morePopup=true"></image>
         <button class='orderDetail_fd1_5_c0_ijjj' @tap.stop="openPopupFunc()" v-if="daren_id">{{$t('打赏')}}</button>
       </view>
     </view>
   </view>
   <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
    <view v-if="showChecked" class="flex align-center justify-between padding-bottom-24 padding-top-24 padding-lr-32">
      <BenBtn @change="cancelALlC" background="#f8f8f8" color="#333" title=" 取消" />
      <view class="flex align-center">
        <BenBtn @change="changeZhuanAlls" class="margin-right-24" title="逐条转发" />
        <BenBtn @change="changeDelAll" title="删除选中" />
      </view>
    </view>
    <scroll-view @scrolltoupper="scrolltoupper" scroll-y="true" style="flex: 1;overflow: auto;"
      :scroll-top="scrollTopNum + 24">
      <view style="flex: 1;"
        class="padding-right-32 padding-bottom-24 padding-left-32 padding-bottom-46 chatBoxs padding-top-40"
        @click.passive="changeOut">
        <u-loadmore v-if="showLoadings" status="loading" loadingText="" marginBottom="20" />
        <BenChatList v-for="(item, index) in getChatList" :username="item.from_user.nickname"
          :userImg="item.from_user.avatar" :key="index" :useIndex="index" :showChecked="showChecked"
          :content="item.type === 1 ? item.payload.text : item.payload.url" :me="item.from == userInfo.uid ? 1 : 0"
          :types="item.type" :info="item" :timeOut="timeOut" ref="lists" @removeMessage="removeMessage"
          @changeUseIndex="changeUseIndex" @likeMessage="likeMessage" @changeOtherInfo="changeOtherInfo"
          @changBos="changBos" @changeTurnTo="changeTurnTo" @changeTurnToMe="changeTurnToMe"
          @zhuanMessage="zhuanMessage" @updateMessage="updateMessage" @delMessage="delMessage"
          @chooseALlMessage="chooseALlMessage" @changeCheckItem="changeCheckItem" @wantToSee="wantToSee" />
      </view>
    </scroll-view>
    <!-- <view class="bottom_box flex align-center justify-between" @tap.stop="handleJumpDiy" data-type="navigateTo"
      :data-url="`/pages/barsPage/pinqinghongniang/pinqinghongniang?user_id=`+userUid" v-if="isShow==1 && isHongniang!=1 " >
      <text>线下约见，聘请红娘</text>
      <view class="flex align-center justify-center">></view>
    </view> -->
    <BenChatInput :showChecked="showChecked" :isSJ="isSJ" :info="{ isDel: false }"
      @createdYuYinMessage="createdYuYinMessage" @createdVideoMessage="createdVideoMessage" @changePhoto="changePhoto"
      @confirm="confirm" @changeTurn="changeTurn" @changeFocus="changeFocus" @changeLike="changeLike"
      @closeChoose="closeChoose" @wantToGift="wantToGift" :group="type_ === 'one' ? false : true" ref="inputs" />

    <fu-popup mode="center" v-model="showUpdate">
      <view class="bg-white padding-lr-32 padding-tb-32 radius-16">
        <view class=" margin-bottom-24 fu-fs28 text-333">
          编辑消息
        </view>
        <u-textarea autoHeight class="width-400" placeholder="消息内容" v-model="textMessage" maxlength="500"></u-textarea>
        <view class="flex align-center justify-around margin-top-24">
          <view @click="showUpdate = false" class="bg-f8 padding-lr-24 padding-tb-24 radius-16">
            取消
          </view>
          <view @click="updateMessageReal" class="bg-theme padding-lr-24 padding-tb-24 text-white radius-16">
            确定
          </view>
        </view>
      </view>
    </fu-popup>
    <benben-popup v-model="popupShow1697169234368" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
      <!---flex布局flex布局开始-->
      <view class="flex benben-flex-layout flex-wrap align-center">
        <view class='flex flex-direction flex-wrap align-stretch datingMaterials_fd5_0'>
          <view class='flex flex-wrap align-center justify-center datingMaterials_fd5_0_c0'>
            <text class='datingMaterials_fd5_0_c0_c0'>送礼物</text>
          </view>
          <view class='flex flex-wrap align-center'>
            <view style="position: relative">
              <benben-select-diy ref="showSelectPopup1697169616999" class-name='flex flex-wrap flex'
                :items.sync="tempgiftList" v-model="gift_id" default-type="aid" default-label="gold"
                :label.sync="needGold" :allow-cancel='false' type="radio" :disabled='false'>
                <swiper ref="benbenSwiperfd5_0_c1_c0" @change="bannerIndexfd5_0_c1_c0 = $event.detail.current"
                  class='flex position-relative datingMaterials_fd5_0_c1_c0' previous-margin="0rpx" next-margin="0rpx"
                  :display-multiple-items="1" :interval="5000" :duration="500">
                  <swiper-item class='flex' v-for='(c,v) in giftList'>
                    <view class='flex flex-wrap'>
                      <template v-for='(item,key0) in tempgiftList' v-if="key0 >= (v * 8) && key0 < ((v + 1) * 8)">
                        <view v-if="item.isSelected"
                          class='flex flex-direction flex-wrap align-center flex datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0'
                          :key="key0" @tap="$refs.showSelectPopup1697169616999.tapHandle(key0)">
                          <image class='datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0_c0' mode="aspectFit" :src='item.icon'>
                          </image>
                          <text class='datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0_c1'>{{item.title}}</text>
                          <text class='datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0_c2'>{{item.gold}}金币</text>
                        </view>
                        <view v-else
                          class='flex flex-direction flex-wrap align-center flex datingMaterials_fd5_0_c1_c0_c1_c0_c0_c1'
                          :key="key0" @tap="$refs.showSelectPopup1697169616999.tapHandle(key0)">
                          <image class='datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0_c0' mode="aspectFit" :src='item.icon'>
                          </image>
                          <text class='datingMaterials_fd5_0_c1_c0_c1_c0_c0_c1_c1'>{{item.title}}</text>
                          <text class='datingMaterials_fd5_0_c1_c0_c1_c0_c0_c1_c2'>{{item.gold}}金币</text>
                        </view>
                      </template>
                    </view>
                  </swiper-item>
                </swiper>
              </benben-select-diy>
              <view style="position: absolute"
                class="flex dot flex align-center justify-center datingMaterials_swiperDotfd5_0_c1_c0">
                <template v-for="(item, index) in giftList.length">
                  <view :key="index" v-if="bannerIndexfd5_0_c1_c0 == index"
                    class="flex dot selected flex align-center justify-center datingMaterials_swiperDotSelectedfd5_0_c1_c0">
                  </view>
                  <view :key="index" v-else
                    class="flex dot unselected flex align-center justify-center datingMaterials_swiperDotUnselectedfd5_0_c1_c0">
                  </view>
                </template>
              </view>
            </view>
          </view>
          <view class='flex flex-wrap align-center datingMaterials_fd5_0_c2'>
            <image class='datingMaterials_fd5_0_c2_c0' mode="aspectFit" :src='STATIC_URL+"197.png"'></image>
            <text class='datingMaterials_fd5_0_c2_c1' @tap.stop="goRecharge">{{myGold}} ></text>
            <view class='flex flex-wrap align-center datingMaterials_fd5_0_c2_c2'>
              <text class='datingMaterials_fd5_0_c2_c2_c0'>数量</text>
              <view class='flex flex-wrap align-center justify-center datingMaterials_fd5_0_c2_c2_c1'>
                <input type="number" @input="changeNum" class='datingMaterials_fd5_0_c2_c2_c1_c0' maxlength="2"
                  v-model="gNum">
              </view>
              <button class='datingMaterials_fd5_0_c2_c2_c2' @tap.stop="notEnoughFunc()">赠送</button>
            </view>
          </view>
        </view>
      </view>
      <!---flex布局flex布局结束-->
    </benben-popup>

    <benben-popup v-model="popupShow1697169633154" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
      <!---flex布局flex布局开始-->
      <view class="flex benben-flex-layout flex-wrap align-center">
        <view class='flex flex-direction flex-wrap align-stretch datingMaterials_fd6_0'>
          <view class='flex flex-wrap align-center justify-between datingMaterials_fd6_0_c0'>
            <view class='flex flex-wrap align-center datingMaterials_fd6_0_c0_c0'>
            </view>
            <text class='datingMaterials_fd6_0_c0_c1'>金币余额不足</text>
            <image class='datingMaterials_fd6_0_c0_c2' mode="aspectFit" :src='STATIC_URL+"182.png"'
              @tap="popupShow1697169633154 = false"></image>
          </view>
          <view class='flex flex-wrap align-center datingMaterials_fd6_0_c1'>
            <image class='datingMaterials_fd6_0_c1_c0_0' mode="aspectFit" :src='STATIC_URL+"197.png"'></image>
            <text class='datingMaterials_fd6_0_c1_c1'>我的金币:{{myGold}}</text>
          </view>
          <view class='flex flex-wrap align-center datingMaterials_fd6_0_c2'>
            <benben-select-diy ref="showSelectPopup1697169619911" class-name='flex flex-wrap flex'
              :items.sync="rechargeList" v-model="mygold_id" default-type="aid" default-label="gold"
              :allow-cancel='false' type="radio" :disabled='false'>
              <template v-for='(item,key0) in rechargeList'>
                <view v-if="item.isSelected"
                  class='flex flex-direction align-center justify-center flex datingMaterials_fd6_0_c2_c0_c0'
                  :key="key0" @tap="$refs.showSelectPopup1697169619911.tapHandle(key0)">
                  <view class='flex flex-wrap align-center justify-center'>
                    <image class='datingMaterials_fd6_0_c1_c0' mode="aspectFit" :src='STATIC_URL+"197.png"'></image>
                    <text class='datingMaterials_fd6_0_c2_c0_c0_c0_c1'>{{item.gold}}</text>
                  </view>
                  <view class='flex flex-wrap align-center justify-center datingMaterials_fd6_0_c2_c0_c0_c1'>
                    <text class='datingMaterials_fd6_0_c2_c0_c0_c1_c0'>￥{{item.money}}</text>
                  </view>
                </view>
                <view v-else class='flex flex-direction align-center justify-center flex datingMaterials_fd6_0_c2_c0_c1'
                  :key="key0" @tap="$refs.showSelectPopup1697169619911.tapHandle(key0)">
                  <view class='flex flex-wrap align-center justify-center'>
                    <image class='datingMaterials_fd6_0_c1_c0' mode="aspectFit" :src='STATIC_URL+"197.png"'></image>
                    <text class='datingMaterials_fd6_0_c2_c0_c0_c0_c1'>{{item.gold}}</text>
                  </view>
                  <view class='flex flex-wrap align-center justify-center datingMaterials_fd6_0_c2_c0_c0_c1'>
                    <text class='datingMaterials_fd6_0_c2_c0_c0_c1_c0'>￥{{item.money}}</text>
                  </view>
                </view>
              </template>
            </benben-select-diy>
          </view>
          <view class='flex flex-wrap align-center datingMaterials_fd6_0_c3'>
            <benben-select-diy ref="showSelectPopup1697169640335" class-name='flex flex' :items.sync="payment"
              v-model="payment_id" default-type="value" default-label="name" :allow-cancel='false' type="radio"
              :disabled='false'>
              <template v-for='(item,key0) in payment'>
                <view v-if="item.isSelected" class='flex justify-center flex datingMaterials_fd6_0_c3_c0_c0' :key="key0"
                  @tap="$refs.showSelectPopup1697169640335.tapHandle(key0)">
                  <view class='flex flex-wrap align-center justify-center'>
                    <image class='datingMaterials_fd6_0_c0_c2' mode="aspectFit" :src='STATIC_URL + item.image'></image>
                    <text class='datingMaterials_fd6_0_c3_c0_c0_c0_c1' v-if="item.value == '1'">{{item.name}}</text>
                    <text class='datingMaterials_fd6_0_c3_c0_c1_c0_c1' v-else>{{item.name}}</text>
                  </view>
                </view>
                <view v-else class='flex justify-center flex datingMaterials_fd6_0_c3_c0_c1' :key="key0"
                  @tap="$refs.showSelectPopup1697169640335.tapHandle(key0)">
                  <view class='flex flex-wrap align-center justify-center'>
                    <image class='datingMaterials_fd6_0_c0_c2' mode="aspectFit" :src='STATIC_URL + item.image'></image>
                    <text class='datingMaterials_fd6_0_c3_c0_c0_c0_c1' v-if="item.value == '1'">{{item.name}}</text>
                    <text class='datingMaterials_fd6_0_c3_c0_c1_c0_c1' v-else>{{item.name}}</text>
                  </view>
                </view>
              </template>
            </benben-select-diy>
          </view>
          <view class='flex flex-wrap align-center justify-center datingMaterials_fd6_0_c4'>
            <button class='datingMaterials_fd6_0_c4_c0' @tap.stop="surePay">立即支付</button>
          </view>
        </view>
      </view>
      <!---flex布局flex布局结束-->
    </benben-popup>

     <benben-popup v-model="morePopup" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
       <view class="more_box flex flex-direction align-stretch">
         <view class="more_con flex align-center justify-center" @tap.stop="goJubao">举报</view>
         <view class="more_con flex align-center justify-center" style="border: none;" @tap.stop="goLahei">拉黑</view>
         <view class="line"></view>
         <view class="more_con flex align-center justify-center" style="border: none;color: #999999;" @tap.stop="morePopup=false">取消</view>
       </view>
     </benben-popup>
     <benben-popup v-model="laheiPopup" :mask="true" :mask-close-able="false" mode='center'>
       <!---删除弹窗flex布局开始-->
       <view class="flex flex-direction flex-wrap align-center userHomepage_flex_1_ijjj">
         <text class='userHomepage_fd1_0_ijjj'>{{$t('提示')}}</text>
         <text class='userHomepage_fd1_1_ijjj'>{{$t('确认拉黑该用户吗？')}}</text>
         <view class='flex flex-wrap align-center userHomepage_fd1_2_ijjj'>
           <button class='userHomepage_fd1_2_c0_ijjj' @tap.stop="laheiPopup=false">{{$t('取消')}}</button>
           <button class='userHomepage_fd1_2_c1_ijjj' @tap.stop="getex445027600ad7Func()">{{$t('确认')}}</button>
         </view>
       </view>

       <!---删除弹窗flex布局结束-->

     </benben-popup>
     <benben-popup v-model="popupShow1750305526950" :mask="true" :mask-close-able="false" mode='center'>
       <!---删除弹窗flex布局开始-->
       <view class="flex flex-direction flex-wrap align-center orderDetail_flex_2_ijjj">
         <text class='orderDetail_fd2_0_ijjj'>{{$t('打赏')}}</text>
         <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd2_1_ijjj'>
           <view class='flex flex-wrap align-center orderDetail_fd2_1_c0_ijjj'>
             <benben-input class='orderDetail_fd2_1_c0_c0_ijjj' type="number" :placeholder="$t('请输入打赏金额')"
               confirm-type="done" :maxlength="-1" :adjust-position='true'
               placeholder-style="color:rgba(190, 190, 190, 1);font-size:32rpx" v-model="price" />
             <text class='orderDetail_fd2_1_c0_c1_ijjj'>{{$t('鲜花')}}</text>
           </view>
           <view class='flex flex-wrap align-center orderDetail_fd2_1_c1_ijjj'>
             <text>{{$t('当前剩余金额：')}}</text>
             <text class='orderDetail_fd2_1_c1_c1_ijjj'>{{user_money}}</text>
             <text>{{$t('鲜花')}}</text>
           </view>
         </view>
         <view class='flex flex-wrap align-center orderDetail_fd2_2_ijjj'>
           <button class='orderDetail_fd2_2_c0_ijjj' @tap.stop="popupShow1750305526950=false">{{$t('取消')}}</button>
           <button class='orderDetail_fd2_2_c1_ijjj' @tap.stop="getls85375055b84aFunc()">{{$t('确认')}}</button>
         </view>
       </view>

       <!---删除弹窗flex布局结束-->

     </benben-popup>
     <benben-popup v-model="popupShow1750208772931" :mask="true" :mask-close-able="false" mode='center'>
       <!---删除弹窗flex布局开始-->
       <view class="flex flex-direction flex-wrap align-center release_flex_1_hief">
         <text class='release_fd1_0_hief'>{{$t('请输入密码')}}</text>
         <benben-digital-password :box-num='6' mode='password'
           class-name="flex flex align-center justify-center release_fd1_1_hief" v-model="pay_password">
           <template #default="{ content, active, index }">
             <view :key="index" v-if="active"
               class="flex align-center justify-center active-digital-password release_flex_password_active_fd1_1_hief">
               {{ content }}
             </view>
             <view :key="index" v-else
               class="flex align-center justify-center release_flex_password_noActive_fd1_1_hief">
               {{ content }}
             </view>
           </template>
         </benben-digital-password>
         <view class='flex flex-wrap align-center release_fd1_2_hief'>
           <button class='release_fd1_2_c0_hief' @tap.stop="popupShow1750208772931=false">{{$t('取消')}}</button>
           <button class='release_fd1_2_c1_hief' @tap.stop="payCurrentFunc()">{{$t('确认')}}</button>
         </view>
       </view>

       <!---删除弹窗flex布局结束-->

     </benben-popup>
     <benben-popup v-model="popupShow1750209214689" :mask="true" :mask-close-able="false" mode='center'>
       <!---删除弹窗flex布局开始-->
       <view class="flex flex-direction flex-wrap align-center release_flex_3_hief">
         <text class='release_fd3_0_hief'>{{$t('是否前往设置支付密码？')}}</text>
         <view class='flex flex-wrap align-center release_fd3_1_hief'>
           <button class='release_fd3_1_c0_hief' @tap.stop="popupShow1750209214689=false">{{$t('取消')}}</button>
           <button class='release_fd3_1_c1_hief' @tap.stop="goSetPassFunc()">{{$t('确认')}}</button>
         </view>
       </view>

       <!---删除弹窗flex布局结束-->

     </benben-popup>
  </view>
</template>

<script>
  import {
    validate
  } from '@/common/utils/validate.js'
  import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
  import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
  import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
  import BenChatInput from '@/pages/addressBook/useComponents/ben-chatInput/index.vue';
  import BenChatList from '@/components/ben-chatList/index.vue';
  import {
    LOGIN_PAGE_URL
  } from '../../../../common/config';
  import {
    UPLOAD_IMAGE_URL
  } from '@/common/config.js';
  export default {
    components: {
      BenNavigation,
      BenChatBox,
      BenBtn,
      BenChatInput,
      BenChatList
    },
    data() {
      return {
        timeOut: 120,
        inputHeight: 0,
        showLoadings: false,
        UPLOAD_IMAGE_URL,
        scrollTopNum: 0,
        type_: 'one',
        pageTitle: '',
        session_id: '',
        to: '', // 对方uid
        isTop: 0, // 是否置顶
        userIds: '',
        groupId: '',
        hasPlay: false,
        innerAudioContext: null, // 播放实例
        noMove: false,
        chatListUseIndex: 0, // 当前长按选中的信息索引
        showUpdate: false,
        useMsgID: '',
        textMessage: '',
        showChecked: false,
        "popupShow1697169234368": false,
        "popupShow1697169633154": false,
        tempgiftList: [],
        giftList: [],
        gift_id: "",
        gNum: 1,
        myGold: "",
        needGold: "",
        rechargeList: [],
        "mygold_id": "1",
        "bannerIndexfd5_0_c1_c0": 0,
        "payment": [{
          "name": "微信支付",
          "value": "1",
          "image": '204.png'
        }, {
          "name": "支付宝支付",
          "value": "2",
          "image": '205.png'
        }],
        "payment_id": "1",
        userLid: "",
        userUid: "",
        isSJ: 1,
        isShow: 0,
        isHongniang: 0,
        mobile: '',
        status: '',
        morePopup: false,
        laheiPopup: false,
        popupShow1750305526950: false,
        /** user_money【余额】 **/ "user_money": "",
        /** price【打赏金额】 **/ "price": "",
        popupShow1750208772931: false,
        pay_password: '',
        content: '',
        popupShow1750209214689: false,
        falg: '',
        daren_id: '', //达人id
      };
    },
    onLoad(options) {

      this.type_ = options.type;
      this.pageTitle = options.name;
      this.session_id = options.id;
      this.to = options.to;
      this.isTop = options.isTop;
      this.groupId = options.group_id;
      this.userIds = options.user_id
      this.userLid = options.lid
      if(options.uid){
        this.userUid = options.uid
      }
      if(options.mobile){
        this.mobile = options.mobile
      }
      if(options.status){
        this.status = options.status
      }

      if (options.isHongniang) {
        this.isHongniang = options.isHongniang
      }
      if (options.daren_id) {
        this.daren_id = options.daren_id
      }

      let filterArr = this.$store.state.messageList.filter(i => {
        return i.to === options.to;
      });
      console.log(this.$store.state.messageList);
      // if (this.$store.state.messageList.length <= 0 || filterArr.length <= 0) {
      // TODO store没有数据，并且没有该聊天对象的数据 拉取一次
      this.getHistortDetail();
      // }
      this.setMessageHasReads();
      this.getVconfig()
      this.$nextTick(() => {
        this.scrollTop();
      });
      // this.getSJ()
    },
    onShow() {
      // this.getMyGold()
      // this.getGiftList()
      // this.getRecharge()
      // this.getIsShow()
      this.getxg36d04052bb00Func()
    },
    async onUnload() {
      this.$store.commit('UPDATE_SESSION_HAS_READ', this.session_id);
      this.innerAudioContext.stop();
      await this.setMessageHasReads();
    },
    beforeMount() {
      this.innerAudioContext = uni.createInnerAudioContext();
    },
    computed: {
     userInfo: {
       get() {
         return this.$store.state.userInfo
       },
       set(value) {
         this.$store.commit('updateUserInfo', value)
       },
     },
      isLogin() {
        return this.$store.state.token == '' ? false : true;
      },
      // 获取聊天记录
      getChatList() {
        console.log(12121212,this.$store.state.messageList);
        let arr = this.$store.state.messageList;
        let real = arr.filter(i => {
          return i.to == this.to;
        });
        let fArr = this.$store.state.myFriendsList.filter(i => {
          return i.uid == this.to;
        });
        if (real && real.length > 0 && fArr.length > 0) {
          real[0].list.map(i => {
            i.from_user.nickname = fArr[0].remark === '' ? fArr[0].nickname : fArr[0].remark;
          });
        }
        return real && real.length > 0 ? real[0].list : [];
      },
      // 获取标题 群聊名称
      getPageTitle() {
        let arr = this.$store.state.sessionUserList;
        let real = arr.filter(i => {
          return i.to == this.to;
        });
        return real[0].remark !== '' ? real[0].remark : real[0].userInfo.nickname;
      },
    },
    watch: {
      gift_id() {
        this.gNum = 1
      },
      getChatList: {
        handler: function(news) {
          console.log(news);
          if (news) {
            if (this.noMove) {
              return (this.noMove = false);
            }
            if (!this.$store.state.is_update_check) {
              this.$nextTick(() => {
                this.scrollTop();
              })
            } else {
              this.$store.commit('IS_UPDATE_CHECK', false);
            }
          }
        },
        immediate: true
      }
    },
    methods: {
      //操作打赏列表
      async getls85375055b84aFunc() {
        if (!validate(this.price, 'require')) {
          this.$message.info(this.$t('请输入打赏金额'));
          return false;
        }
        //请求方法
        //数据验证


        let data685375055b84a = await this.$api.post(global.apiUrls.post685375055b84a, {
          price: this.price,
          freeexpertlist_id: this.daren_id
        });

        if (data685375055b84a.data.code != 1) {
          this.$message.info(data685375055b84a.data.msg);
          return
        }
        let info685375055b84a = data685375055b84a.data;
        this.dashang_order_sn = info685375055b84a.data.order_sn
        this.getyhf64a4d364b44Func()
      },
      //订单支付-检测支付密码
      async getyhf64a4d364b44Func() {
        //请求方法
        //数据验证

        let datafalg = await this.$api.post(global.apiUrls.post5f64a4d364b44, {

        });

        if (datafalg.data.code != 1) {
          this.$message.info(datafalg.data.msg);
          return
        }
        let infofalg = datafalg.data;
        this.falg = infofalg.data.falg
        this.price = '';
        this.popupShow1750305526950 = false;
        if (this.falg == '1') {
          this.popupShow1750208772931 = true;
        } else {
          this.popupShow1750209214689 = true;
        }
      },
      //检测支付密码是否正确
      async payCurrentFunc() {
        //请求方法
        //数据验证

        let data5f64a4d364b44 = await this.$api.post(global.apiUrls.post5f64a4d364b44, {
          pay_password: this.pay_password
        });

        if (data5f64a4d364b44.data.code != 1) {
          this.$message.info(data5f64a4d364b44.data.msg);
          return
        }
        let info5f64a4d364b44 = data5f64a4d364b44.data;

        this.gethg41ea9f00a6aeFunc()

        this.popupShow1750208772931 = false;
      },
      //订单-余额支付
      async gethg41ea9f00a6aeFunc() {
        //请求方法
        //数据验证

        let data641ea9f00a6ae = await this.$api.post(global.apiUrls.post641ea9f00a6ae, {
          order_sn: this.dashang_order_sn,
          pay_password: this.pay_password
        });

        if (data641ea9f00a6ae.data.code != 1) {
          this.$message.info(data641ea9f00a6ae.data.msg);
          return
        }
        let info641ea9f00a6ae = data641ea9f00a6ae.data;
        this.$message.info('打赏成功')
        this.getxg36d04052bb00Func()
      },
      //去设置密码
      goSetPassFunc() {
        this.popupShow1750209214689 = false;
        this.$urouter.navigateTo(`/pages/zfmk/paymentPass/paymentPass`);
      },
      //钱包-钱包主页
      async getxg36d04052bb00Func() {
        //请求方法
        //数据验证


        let datauser_money = await this.$api.get(global.apiUrls.post636d04052bb00, {

        });

        if (datauser_money.data.code != 1) {
          this.$message.info(datauser_money.data.msg);
          return
        }
        let infouser_money = datauser_money.data;
        this.user_money = infouser_money.data.user_money

      },
      openPopupFunc(){
        this.popupShow1750305526950 = true
      },
      goLahei(){
        this.morePopup = false
        this.laheiPopup = true
      },
      //种草-用户-拉黑/取消拉黑(2023-0423)
      async getex445027600ad7Func() {
        //请求方法
        //数据验证


        let data6445027600ad7 = await this.$api.dbPost(global.apiUrls.post6445027600ad7, {
          forbidden_user_id: this.uid
        });
        if (!data6445027600ad7) return
        if (data6445027600ad7.data.code != 1) {
          this.$message.info(data6445027600ad7.data.msg);
          return
        }
        let info6445027600ad7 = data6445027600ad7.data;


        this.laheiPopup = false;
        uni.showToast({
          title: this.$t('拉成成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.$urouter.navigateBack(1);
        }, 500)
      },
      goJubao(){
        this.morePopup = false
        uni.navigateTo({
          url: '/pages/homePage/reportUser/reportUser?aid='+this.userUid+'&type=2'
        })
      },
      call(){
        uni.makePhoneCall({
          phoneNumber: this.mobile
        })
      },
      // 是否显示线下约见入口
      getIsShow() {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let data = {
          from: uid,
          api_token,
          to: this.to
        };
        this.$api.post(`/m1369/67da7715ac484`, data).then((res) => {
          console.log('res.data.data', res.data.data);
          this.isShow = res.data.data

        })
      },
      // 去金币充值
      goRecharge() {
        if (this.isLogin) {
          // #ifndef MP-WEIXIN
          uni.navigateTo({
            url: '/pages/wdjb/coinRecharges/coinRecharges'
          })
          // #endif
          // #ifdef MP-WEIXIN
          return this.$message.info('请前往相遇诺优APP充值金币')
          // #endif
        } else {
          this.toLoginDiy();
        }

      },
      getSJ() {
        this.$api.post(`/m1369/65a88421338de`).then((res) => {
          this.isSJ = res.data.data.falg
          console.log("看看上架", this.isSJ)
        })
      },
      cancelALlC() {
        this.showChecked = false
        let obj = {
          to: this.to,
          msgid: ''
        };
        this.$store.commit('UPDATE_MESSAGE_CHEKC_ALL', obj);
      },
      changeZhuanAlls() {
        let uids = this.getChatList.filter(i => i.isCheck)
        if (uids.length <= 0) return
        let uMsgid = uids.map(i =>
          i.msgid).toString()
        console.log(uMsgid);
        uni.showModal({
          title: "提示",
          content: "是否转发选中的消息（语音消息无法转发）",
          success: (res) => {
            if (res.confirm) {
              this.showChecked = false
              uni.setStorageSync('local_turnInfo_list', uids)
              // uni.navigateTo({
              // 	url: `/pages/addressBook/components/chooseTurnUser/index?isList=1&group=${this.type_}`
              // })
              uni.navigateTo({
                url: `/pages/addressBook/components/chooseTurnUser/index?msgId=${uMsgid}&group=${this.type_}`
              })
            }
          }
        })

      },
      changeDelAll() {
        let uids = this.getChatList.filter(i => i.isCheck)
        if (uids.length <= 0) return
        let final = uids.map(i => i.msgid).toString()
        console.log(final);
        uni.showModal({
          title: '提示',
          content: '是否删除选中的消息？',
          success: async (res) => {
            if (res.confirm) {
              uni.showLoading({
                title: '删除中'
              })
              let {
                api_token,
                uid
              } = this.$store.state.WSURL;
              let data = {
                from: uid,
                api_token,
                session_id: this.session_id,
                msgid: final
              };
              const res = await this.$api.post(global.apiUrls.clearUserMessage, data)
              console.log(res);
              if (res.data.code == 1) {
                uni.hideLoading()
                uni.showToast({
                  title: '已删除',
                  icon: ' success'
                })
                this.getHistortDetail();
                this.showChecked = false
              } else {
                uni.hideLoading()
                uni.showToast({
                  title: res.data.msg,
                  icon: 'error'
                })
              }
            }
          }
        })
      },
      changeCheckItem(val) {
        if (!val.isCheck) {
          let lists = this.getChatList.filter(i => {
            return i.isCheck
          })
          if (lists.length >= 10) {
            return uni.showToast({
              title: '最多选择10条',
              icon: 'none'
            })
          }
        }
        let obj = {
          to: this.to,
          msgid: val.msgid
        };
        this.$store.commit('IS_UPDATE_CHECK', true);
        this.$store.commit('UPDATE_MESSAGE_CHEKC', obj);
      },
      chooseALlMessage(val) {
        let obj = {
          to: this.to,
          msgid: val.msgid
        };
        this.$store.commit('UPDATE_MESSAGE_CHEKC_ALL', obj);
        this.showChecked = true
      },
      delMessage(val) {
        console.log(val);
        let that = this
        uni.showModal({
          title: '提示',
          content: '是否删除该条消息？',
          success: async (res) => {
            if (res.confirm) {
              uni.showLoading({
                title: '删除中'
              })
              let {
                api_token,
                uid
              } = this.$store.state.WSURL;
              let data = {
                from: uid,
                api_token,
                session_id: this.session_id,
                msgid: val.msgid
              };
              const res = await this.$api.post(global.apiUrls.clearUserMessage, data)
              console.log(res);
              if (res.data.code == 1) {
                uni.showToast({
                  title: '已删除',
                  icon: ' success'
                })
                this.getHistortDetail();
              } else {
                uni.hideLoading()
                uni.showToast({
                  title: res.data.msg,
                  icon: 'error'
                })
              }
            }
          }
        })
      },
      async updateMessageReal() {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let data = {
          from: uid,
          api_token,
          group_id: this.groupId,
          type: '1',
          text: this.textMessage,
          msgid: this.useMsgID
        };
        let res = await this.$api.post(global.apiUrls.updateMessageMy, data);
        console.log(res);
        if (res.data.code == 1) {
          this.getChatList.map(i => {
            if (i.msgid == this.useMsgID) {
              i.payload.text = data.text
            }
          })
          this.showUpdate = false
          this.textMessage = ''
          this.useMsgID = ''
        }
      },
      async updateMessage(val) {
        this.showUpdate = true
        this.textMessage = val.payload.text
        this.useMsgID = val.msgid
      },
      changeLike() {
        uni.navigateTo({
          url: `/pages/tab/myCollection/index?isPage=no&to=${this.to}`
        });
      },
      zhuanMessage(val) {
        console.log(val);
        uni.setStorageSync('local_turnInfo', val.payload)
        uni.navigateTo({
          url: `/pages/addressBook/components/chooseTurnUser/index?msgId=${val.msgid}&type=${val.type}&group=${this.type_}`
        })
      },
      async getVconfig() {
        const res = await this.$api.post(global.apiUrls.getConfigC)
        console.log(res)
        if (res.data.code == 1) {
          this.timeOut = res.data.data.revoke_message_time * 60
        } else {
          this.timeOut = 120
        }

      },
      changeTurnToMe(val) {
        let {
          payload
        } = val;
        uni.navigateTo({
          url: `/pages/addressBook/components/turnMoneyEnter/index?money=${payload.money}&time=${val.time}&status=${payload.status}&type=me`
        });
      },
      changeTurnTo(val) {
        console.log(val);
        let {
          payload
        } = val;
        uni.navigateTo({
          url: `/pages/addressBook/components/turnMoneyEnter/index?order_sn=${payload.order_sn}&money=${payload.money}&time=${val.time}&status=${payload.status}`
        });
      },
      closeChoose() {
        this.showChecked = false
      },
      wantToGift(val) {
        this.popupShow1697169234368 = val
      },
      changeFocus() {
        this.scrollTopNum = this.scrollTopNum - 1;
        this.$refs.inputs.CLOSE();
        this.showChecked = false
        let obj = {
          to: this.to,
          msgid: ''
        };
        this.$store.commit('UPDATE_MESSAGE_CHEKC_ALL', obj);
        this.$nextTick(() => {
          this.scrollTop();
        });
      },
      changeTurn() {
        uni.redirectTo({
          url: '/pages/addressBook/components/turnMoney/index'
        });
      },
      // 语音播放
      changBos(val) {
        // 先全部关闭动画
        // let obj = {
        // 	to: this.to,
        // 	msgid: '',
        // 	status: false
        // };
        // this.$store.commit('UPDATE_MESSAGE_AUTO_STATUS', obj);
        if (this.listenCopy === val.payload.url) {
          // 同一个语音点击第二次 暂停播放
          this.innerAudioContext.stop();
          let obj = {
            to: this.to,
            msgid: val.msgid,
            status: false
          };
          this.$store.commit('UPDATE_MESSAGE_AUTO_STATUS', obj);
          this.listenCopy = '';
          return;
        }
        if (this.listenCopy != val.payload.url) {
          // 先暂停其他的播放
          this.innerAudioContext.stop();
          // 播放
          this.listenCopy = val.payload.url;
          this.innerAudioContext.autoplay = true;
          this.innerAudioContext.src = val.payload.url;
          let obj = {
            to: this.to,
            msgid: val.msgid,
            status: true
          };
          this.$store.commit('UPDATE_MESSAGE_AUTO_STATUS', obj);
          this.innerAudioContext.onPlay(() => {
            // console.log('开始播放');
          });
          this.innerAudioContext.play();
          let that = this
          this.innerAudioContext.onEnded(() => {
            this.listenCopy = ''
            console.log('end');
            let obj = {
              to: this.to,
              msgid: val.msgid,
              status: false
            };
            this.$store.commit('UPDATE_MESSAGE_AUTO_STATUS', obj);
          })
        }
      },
      // 创建视频消息
      async createdVideoMessage(val) {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let data = {
          from: uid,
          to: this.to,
          type: 1,
          video_id: Number(val),
          api_token
        };
        let res = await this.$api.post(global.apiUrls.createdVideoMessage, data);
        if (res.data.code == 1) {
          res.data.data.isCheck = false
          // 记录我发送的图片消息
          let obj = {
            to: this.to,
            list: [res.data.data]
          };
          this.$store.commit('UPDATE_MESSAGE_LIST', obj);
        } else {
          this.$message.info(res.data.msg);
        }
      },
      // 创建语音消息
      async createdYuYinMessage(val) {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let data = {
          from: uid,
          to: this.to,
          type: 1,
          audio_id: val,
          api_token
        };
        let res = await this.$api.post(global.apiUrls.createAudioMessage, data);
        if (res.data.code == 1) {
          console.log(res);
          res.data.data.isAuto = false
          res.data.data.isCheck = false
          // 记录我发送的图片消息
          let obj = {
            to: this.to,
            list: [res.data.data]
          };
          this.$store.commit('UPDATE_MESSAGE_LIST', obj);
        } else {
          this.$message.info(res.data.msg);
        }
      },
      // 上拉加载更多消息
      async scrolltoupper() {
        this.showLoadings = true;
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let data = {
          from: uid,
          session_id: this.session_id,
          api_token,
          next_msgid: this.getMsgNextId()
        };
        if (data.next_msgid === '') {
          return (this.showLoadings = false);
        }
        if (data.next_msgid === 'reset') {
          // 该类型解释：
          // 群内的操作通知会发送 type=100 的服务端通知，如果本地没有该群的会话，创建关于该会话的群聊记录后造成进去群聊中上拉加载会报错（此时没有next_msgid）
          // 该类型解决此问题。表示该群的聊天记录需要重新获取（群内上屏消息为一次性消息）
          this.showLoadings = false;
          this.getHistortDetail();
          return;
        }
        let res = await this.$api.post(global.apiUrls.getHistoryList, data);
        console.log(res);
        this.noMove = true;
        this.showLoadings = false;
        if (res.data.code === '1') {
          res.data.data.messageList.map(i => {
            i.isCheck = false
            if (i.type == 3) {
              // 给语音消息打上播放标识
              i.isAuto = false
            }
          })
          let obj = {
            to: this.to,
            list: [...res.data.data.messageList.reverse(), ...this.getChatList],
            next_msgid: res.data.data.next_msgid
          };
          this.$store.commit('SET_MESSAGE_LIST', obj);
        }
      },
      // 获取消息拉去分页
      getMsgNextId() {
        let arr = this.$store.state.messageList;
        let real = arr.filter(i => {
          return i.to === this.to;
        });
        return real[0].next_msgid;
      },
      changeOtherInfo(val) {
        console.log("aaaaa", val)
        // uni.navigateTo({
        //   url: `/pages/addressBook/components/chatUserInfo/index?id=${val.from}`
        // });
      },
      // backTo_() {
      //   console.log(111111);
      //   uni.navigateBack();
      // },
      // 收藏消息
      async likeMessage(val) {
        console.log(val);
        let {
          msgid
        } = val;
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let form = {
          from: uid,
          session_type: 1,
          api_token,
          msgid
        };
        let res = await this.$api.post(global.apiUrls.likeMessage, form);
        console.log(res);
        if (res.data.code == 1) {
          this.$message.info('已收藏');
        } else {
          this.$message.info(res.data.msg);
        }
      },
      // 长按回调 先关闭所有打开的，再开启当前的
      changeUseIndex(val) {
        this.chatListUseIndex = val;
        this.$refs.lists.map(i => {
          i.closed();
        });
        this.$refs.lists[this.chatListUseIndex].opened();
      },
      // 消息已读
      async setMessageHasReads() {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let form = {
          from: uid,
          session_id: this.session_id,
          api_token
        };
        let res = await this.$api.post(global.apiUrls.setMessageHasRead, form);
        // 通知本地做出修改
        this.$store.commit('UPDATE_SESSION_HAS_READ', this.session_id);
      },
      // 消息撤回
      async removeMessage(val) {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        console.log(val);
        let data = {
          from: uid,
          msgid: val.msgid,
          session_type: 1,
          api_token
        };
        let res = await this.$api.post(global.apiUrls.removeMessage, data);
        console.log(res);
        if (res.data.code === '1') {
          // 通知撤回消息
          let obj = {
            to: this.to,
            msgid: val.msgid
          };
          this.$store.commit('UPDATE_REMOVE_MESSAGE_LIST', obj);
        } else {
          this.$message.info('撤回失败');
        }
      },
      // 选中图片回调
      async changePhoto(val) {
        console.log(val);
        let that = this;
        let arr = [];
        val.map(i => {
          uni.uploadFile({
            url: that.UPLOAD_IMAGE_URL, //仅为示例，非真实的接口地址
            filePath: i,
            name: 'file',
            formData: {
              user: 'test'
            },
            success: uploadFileRes => {
              let datas = JSON.parse(uploadFileRes.data);
              // 创建图片信息
              // arr.push(datas.data)
              // if (arr.length >= val.length) {
              // 	// 后端有发送延迟，前端做队列处理 保证对方收到全部图片消息
              // 	let a = 0
              // 	that.timer = setInterval(() => {
              // 		if(a > arr.length -1) {
              // 			clearInterval(that.timer)
              // 			return
              // 		}
              // 		that.createPhotoMessage(arr[a]);
              // 		a ++
              // 	}, 300)
              // }
              that.createPhotoMessage(datas.data);
            },
            fail: error => {
              console.log(error);
            }
          });
        });
      },
      // 创建图片消息
      async createPhotoMessage(val, flag) {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let form = {
          from: uid,
          to: this.to,
          type: 1,
          image_id: Number(val[0].id),
          api_token
        };
        if (flag) {
          form.is_gift = val[0].aid
          form.num = this.gNum
        }
        let res = await this.$api.post(global.apiUrls.createImageMessage, form);
        console.log(res);
        if (res.data.code === '1') {
          res.data.data.isCheck = false
          // 记录我发送的图片消息
          let obj = {
            to: this.to,
            list: [res.data.data]
          };
          this.$store.commit('UPDATE_MESSAGE_LIST', obj);
          // this.getIsShow()
          // this.$nextTick(() => {
          // 	this.scrollTop();
          // });
        }
      },
      // 获取会话详情
      async getHistortDetail() {
        let {
          api_token,
          uid
        } = this.$store.state.WSURL;
        let data = {
          from: uid,
          session_id: this.session_id,
          api_token
        };
        console.log(data);
        let res = await this.$api.post(global.apiUrls.getHistoryList, data);
        console.log(res);
        if (res.data.code === '1') {
          res.data.data.messageList.map(i => {
            i.isCheck = false
            if (i.type == 3) {
              // 给语音消息打上播放标识
              i.isAuto = false
            }
          })
          let obj = {
            to: this.to,
            list: res.data.data.messageList.reverse(),
            next_msgid: res.data.data.next_msgid
          };
          this.$store.commit('SET_MESSAGE_LIST', obj);
          this.$nextTick(() => {
            this.scrollTop();
          });
        }
      },
      // 发送信息
      async confirm(val) {
        if (val.trim() == '') {
          return this.$message.info('无法发送空白消息');
        }
        let data = uni.getStorageSync('wsInfo', data);
        console.log(data);
        let form = {
          from: data.uid,
          to: this.to,
          type: 1,
          text: val,
          api_token: data.api_token
        };
        let res = await this.$api.post(global.apiUrls.createTextMessage, form);
        console.log(res);
        if (res.data.code === '1') {
          res.data.data.isCheck = false
          // 清空输入框文字
          this.$refs.inputs.clearInput();
          // 记录我发送的消息
          let obj = {
            to: this.to,
            list: [res.data.data]
          };
          this.$store.commit('UPDATE_MESSAGE_LIST', obj);
          // this.getIsShow()
          // this.$nextTick(() => {
          // 	this.scrollTop();
          // });
        } else {
          this.$message.info(res.data.msg);
        }
      },
      // 自动滚动最新信息位置
      scrollTop() {
        let that = this;
        const query = uni.createSelectorQuery().in(this);
        query
          .select('.chatBoxs')
          .boundingClientRect(data => {
            console.log(data);
            that.scrollTopNum = data.height;
          })
          .exec();
      },

      changeOut() {
        this.$refs.inputs.CLOSE();
        this.$refs.lists[this.chatListUseIndex].closed();
      },
      changeOut_() {
        console.log(this.$refs.lists);
        if (!this.$refs.lists || this.$refs.lists.length <= 0) return;
        this.$refs.lists[this.chatListUseIndex].closed();
      },
      // 更多
      toInfos() {
        if (this.type_ === 'one') {
          uni.navigateTo({
            url: `/pages/addressBook/components/chatInfo/index?isTop=${this.isTop}&session_id=${this.session_id}&to=${this.to}&user_id=${this.userIds}`
          });
        } else {
          // 群聊
          uni.navigateTo({
            url: `/pages/addressBook/components/chatGroupInfo/index?id=${this.groupId}`
          });
        }
      },
      open() {},
      toRemark() {
        uni.navigateTo({
          url: '/pages/addressBook/components/setRemark/index'
        });
      },
      // 更多信息
      moreInfo() {
        uni.navigateTo({
          url: '/pages/addressBook/components/moreInfo/index'
        });
      },
      getRecharge() {
        this.$api.post('/m15973/652617393cba0').then((res) => {
          if (res.data.code == 1) {
            this.rechargeList = res.data.data;
          }
        }).catch((err) => {
          console.error(err);
        });
      },
      getGiftList() {
        this.$api.post('/m15973/65278424bd2d3').then((res) => {
          if (res.data.code == 1) {
            let list = res.data.data;
            for (let i = 0, l = list.length; i < l; i += 8) {
              this.giftList.push(list.slice(i, i + 8));
            }
            this.tempgiftList = list.map(item => {
              return {
                ...item,
                id: item.icon_id
              }
            })
          }
        }).catch((err) => {
          console.error(err);
        });
      },
      getMyGold() {
        this.$api.post('/m15973/5cc45274d6be9').then((res) => {
          if (res.data.code == 1) {
            this.myGold = res.data.data.gold
          }
        }).catch((err) => {
          console.error(err);
        });
      },
      notEnoughFunc() {
        if (!this.needGold) {
          this.$message.info("请选择您要赠送的礼物");
          return;
        }
        if (this.myGold - this.needGold * this.gNum >= 0) {
          //赠送
          let uid = this.to.split("user-")[1]
          this.$api.post('/m15973/652784da7439d', {
            gid: this.gift_id,
            uid: uid,
            num: this.gNum
          }).then((res) => {
            if (res.data.code == 1) {
              // 送了
              this.popupShow1697169234368 = false
              this.$message.info("赠送成功")
              let cgift = this.tempgiftList.filter(ele => ele.aid == this.gift_id)
              this.createPhotoMessage(cgift, 1)
              this.getMyGold()
            } else {
              this.$message.info(res.data.msg)
            }
          })
        } else {
          //金币不足充值金币
          this.popupShow1697169234368 = false;
          this.popupShow1697169633154 = true;
        }
      },
      wantToSee(id, lid) {
        console.log(111111111111111111111, id, lid)
        lid && uni.navigateTo({
          url: `/pages/www/datingMaterials/datingMaterials?uid=${id}&lid=${lid}`
        })
      },
      surePay() {
        this.$api.post(`/m15973/652770fd687e0`, {
          id: this.mygold_id
        }).then((res) => {
          if (res.data.code == 1) {
            this.order_sn = res.data.data.order_sn
            this.popupShow1697169633154 = false
            // this.testPay()
            // return false
            if (this.payment_id == 1) {
              this.paymentByWxpay()
            } else {
              this.paymentByAlipay()
            }
          }
        }).catch((err) => {
          console.error(err);
        });
      },
      testPay() {
        this.$api.post(`/m15973/652766297725b`, {
          order_sn: this.order_sn,
        }).then((res) => {
          console.log("结婚时间", res);
          if (res.data.code == 1) {
            uni.navigateTo({
              url: '/pages/wdjb/rechargeSuccessfully/rechargeSuccessfully'
            })
          } else {
            this.$message.info(res.data.msg);
          }
        }).catch((err) => {
          console.error(err);
        });
      },
      getVipList() {
        //买会员
        this.$api.post(`/m15973/62f472f904bc0`, {
          auth: this.userIdentity == 0 ? 2 : 1
        }).then((res) => {
          if (res.data.code == 1) {
            this.vipList = res.data.data
            this.v_id = this.vipList[0].id
            res.data.data.map(item => {
              if (item.long_time == 12) {
                this.v_id = item.id
              }
            })
          }
        }).catch((err) => {
          console.error(err);
        });
      },
      /**
       * @function
       * @description 微信支付
       * @param {Object} sn - 订单号
       */
      paymentByWxpay(sn) {
        this.$api.post(global.apiUrls.wxpayOrder, {
          order_sn: this.order_sn,
          // #ifdef APP-PLUS
          wxpaytype: 'apppay',
          // #endif
          // #ifdef MP-WEIXIN
          wxpaytype: 'minipay',
          // #endif
        }).then(res => {
          // console.log("微信支付回调", res);
          if (res.data.code == 1) {
            let data = res.data.data;
            console.log('支付信息', data);
            uni.requestPayment({
              provider: 'wxpay',
              // #ifdef MP-WEIXIN
              timeStamp: data.timeStamp,
              nonceStr: data.nonceStr,
              package: data.package,
              signType: data.signType,
              paySign: data.paySign,
              // #endif
              // #ifdef APP-PLUS
              orderInfo: data,
              // #endif
              success: (e) => {
                console.log('success', e)
                if (e.errMsg == 'requestPayment:ok') {
                  uni.navigateTo({
                    url: `/pages/wdjb/rechargeSuccessfully/rechargeSuccessfully`
                  })
                }
              },
              fail: (e) => {
                console.log('fail', e);
                // #ifdef APP-PLUS
                let failMsg = 'requestPayment:fail canceled';
                // #endif
                // #ifndef APP-PLUS
                let failMsg = 'requestPayment:fail cancel';
                // #endif
                if (e.errMsg == failMsg) {
                  this.$message.info('取消支付');
                } else {
                  this.$message.info("支付失败,请稍后重试");
                  // this.$message.info("支付失败,原因为: " + e.errMsg);
                }
              },
              complete: () => {
                // console.log("2212: ");
                // this.paySuccess(sn);
                this.loading = false;
              }
            });
          } else {
            this.loading = false;
            this.$message.info("订单无效，支付失败!");
          }
        }).catch(err => {
          this.loading = false;
          console.error('微信支付失败 =>', err);
        })
      },
      /**
       * @function
       * @description 支付宝支付
       * @param {Object} sn - 订单号
       */
      // #ifndef MP-WEIXIN
      paymentByAlipay() {
        this.$api.post(global.apiUrls.alipayOrder, {
          order_sn: this.order_sn,
        }).then(res => {
          console.log("支付宝支付回调", res);
          if (res.data.code == 1) {
            uni.requestPayment({
              provider: 'alipay',
              orderInfo: res.data.data,
              success: (e) => {
                console.log(e, '支付111')
                if (e.errMsg == 'requestPayment:ok') {
                  uni.navigateTo({
                    url: `/pages/wdjb/rechargeSuccessfully/rechargeSuccessfully`
                  })
                }
              },
              fail: (e) => {
                console.log(e, '支付0000')
                if (e.errMsg == 'requestPayment:fail canceled') {
                  this.$message.info('取消支付');
                } else {
                  // this.$message.info("支付失败,原因为: " + e.errMsg);
                  this.$message.info("支付失败,请稍后重试");
                }
              },
              complete: (e) => {
                console.log(e, '支付complete')
                this.loading = false;
              }
            })
          } else {
            this.loading = false;
            this.$message.info("订单无效，支付失败");
          }
        }).catch(err => {
          this.loading = false;
          console.log("支付宝支付失败 => ", err);
        })
      },
      // #endif
      changeNum(e) {
        let val = e.detail.value
        if (val == '' || val == 0) {
          setTimeout(() => {
            this.gNum = 1
          }, 30)
        }
      }
    }
  };
</script>

<style lang="scss" scoped>
  page {
    background: #efefef;
  }

  .sea_ {
    position: relative;
  }

  .sea_::before {
    content: '';
    display: inline-block;
    width: 24rpx;
    height: 24rpx;
    // background: url($backUrl+'my/search-icon.png') no-repeat;
    background-size: cover;
    position: absolute;
    top: 24rpx;
    left: 240rpx;
  }

  .chatT {
    width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: center;
  }

  .datingMaterials_fd5_0_c2_c2_c2 {
    background: #EA4459;
    border-radius: 29rpx 29rpx 29rpx 29rpx;
    width: 132rpx;
    line-height: 58rpx;
    font-size: 28rpx;
    color: #fff;
    height: 58rpx;
  }

  .datingMaterials_fd5_0_c2_c2_c1_c0 {
    color: #FFFFFF;
    font-size: 28rpx;
    font-weight: 400;
    text-align: center;
  }

  .datingMaterials_fd5_0_c2_c2_c1 {
    border: 2px solid rgba(183, 183, 183, 0.22);
    background: rgba(255, 255, 255, 0.14);
    border-radius: 29rpx 29rpx 29rpx 29rpx;
    width: 103rpx;
    height: 58rpx;
    margin: 0rpx 32rpx 0rpx 32rpx;
  }

  .datingMaterials_fd5_0_c2_c2_c0 {
    color: #FFFFFF;
    font-size: 28rpx;
    font-weight: 500;
  }

  .datingMaterials_fd5_0_c2_c2 {
    margin: 0rpx 0rpx 0rpx auto;
  }

  .datingMaterials_fd5_0_c2_c1 {
    color: #F0993F;
    font-size: 28rpx;
    font-weight: 700;
  }

  .datingMaterials_fd5_0_c2_c0 {
    width: 58rpx;
    height: 58rpx;
    border-radius: 0rpx 0rpx 0rpx 0rpx;
    margin: 0rpx 8rpx 0rpx 0rpx;
  }

  .datingMaterials_fd5_0_c2 {
    padding: 41rpx 32rpx 41rpx 32rpx;
  }

  .datingMaterials_fd5_0_c1_c0_c1_c0_c0_c1_c2 {
    color: rgba(161, 161, 161, 1);
    font-size: 22rpx;
    font-weight: 400;
  }

  .datingMaterials_fd5_0_c1_c0_c1_c0_c0_c1_c1 {
    color: #fff;
    font-size: 22rpx;
    font-weight: 500;
    margin: 8rpx 0rpx 8rpx 0rpx;
  }

  .datingMaterials_fd5_0_c1_c0_c1_c0_c0_c1 {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    width: 154rpx;
    height: 196rpx;
    padding: 8rpx 0rpx 0rpx 0rpx;
    margin: 0rpx 10rpx 32rpx 10rpx;
  }

  .datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0_c2 {
    color: #EA4459;
    font-size: 22rpx;
    font-weight: 400;
  }

  .datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0_c1 {
    color: #EA4459;
    font-size: 22rpx;
    font-weight: 500;
    margin: 8rpx 0rpx 8rpx 0rpx;
  }

  .datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0_c0 {
    width: 114rpx;
    height: 96rpx;
    border-radius: 0rpx 0rpx 0rpx 0rpx;
  }

  .datingMaterials_fd5_0_c1_c0_c1_c0_c0_c0 {
    border: 2px solid #EA4459;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    width: 154rpx;
    height: 196rpx;
    margin: 0rpx 10rpx 32rpx 10rpx;
    padding: 8rpx 0rpx 0rpx 0rpx;
  }

  .datingMaterials_fd5_0_c1_c0 {
    width: 710rpx;
    margin: 0rpx 0rpx 0rpx 30rpx;
    height: 500rpx;
  }

  .datingMaterials_swiperDotUnselectedfd5_0_c1_c0 {
    border: 1px solid rgba(0, 0, 0, 0.3);
    background: #BFBFBF;
    width: 8rpx;
    height: 8rpx;
    border-radius: 4rpx 4rpx 4rpx 4rpx;
    margin: 0rpx 6rpx 0rpx 0rpx;
    font-size: 24rpx;
    color: #fff;
  }

  .datingMaterials_swiperDotSelectedfd5_0_c1_c0 {
    border: 1px solid #00A7FF;
    background: #EA4459;
    width: 16rpx;
    height: 8rpx;
    border-radius: 4rpx 4rpx 4rpx 4rpx;
    margin: 0rpx 6rpx 0rpx 0rpx;
    font-size: 24rpx;
    color: #fff;
  }

  ::v-deep .datingMaterials_swiperDotfd5_0_c1_c0 {
    position: absolute;
    bottom: 20rpx;
    left: 0rpx;
    right: 0rpx;
  }

  .datingMaterials_fd5_0_c0_c0 {
    color: #FFFFFF;
    font-size: 32rpx;
    font-weight: 500;
  }

  .datingMaterials_fd5_0_c0 {
    padding: 32rpx 0rpx 43rpx 0rpx;
  }

  .datingMaterials_fd5_0 {
    border: 1px solid #707070;
    background: #161722;
    border-radius: 16rpx 16rpx 0rpx 0rpx;
    width: 750rpx;
  }

  .datingMaterials_fd6_0_c4_c0 {
    background: #EA4459;
    border-radius: 44rpx 44rpx 44rpx 44rpx;
    width: 686rpx;
    line-height: 88rpx;
    font-size: 32rpx;
    color: #fff;
    height: 88rpx;
  }

  .datingMaterials_fd6_0_c4 {
    margin: 0rpx 0rpx 40rpx 0rpx;
  }

  .datingMaterials_fd6_0_c3_c0_c1_c0_c1 {
    color: #00A0EA;
    font-size: 28rpx;
    font-weight: 400;
    margin: 0rpx 0rpx 0rpx 16rpx;
  }

  .datingMaterials_fd6_0_c3_c0_c1 {
    background: #F8F8F8;
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    width: 260rpx;
    height: 80rpx;
    margin: 0rpx 20rpx 0rpx 20rpx;
  }

  .datingMaterials_fd6_0_c3_c0_c0_c0_c1 {
    color: #5ECB71;
    font-size: 28rpx;
    font-weight: 400;
    margin: 0rpx 0rpx 0rpx 16rpx;
  }

  .datingMaterials_fd6_0_c3_c0_c0 {
    border: 2px solid #EA4459;
    background: rgba(234, 68, 89, 0.1);
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    width: 260rpx;
    height: 80rpx;
    margin: 0rpx 20rpx 0rpx 20rpx;
  }

  .datingMaterials_fd6_0_c3 {
    padding: 0rpx 70rpx 0rpx 70rpx;
    margin: 0rpx 0rpx 64rpx 0rpx;
  }

  .datingMaterials_fd6_0_c2_c0_c1 {
    background: #F8F8F8;
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    width: 216rpx;
    height: 152rpx;
    margin: 0rpx 10rpx 20rpx 0rpx;
  }

  .datingMaterials_fd6_0_c2_c0_c0_c1_c0 {
    color: #999999;
    font-size: 24rpx;
    font-weight: 400;
  }

  .datingMaterials_fd6_0_c2_c0_c0_c1 {
    margin: 16rpx 0rpx 0rpx 0rpx;
  }

  .datingMaterials_fd6_0_c2_c0_c0_c0_c1 {
    color: #333333;
    font-size: 32rpx;
    font-weight: 700;
    margin: 0rpx 0rpx 0rpx 4rpx;
  }

  .datingMaterials_fd6_0_c2_c0_c0 {
    border: 2px solid #EA4459;
    background: rgba(234, 68, 89, 0.1);
    border-radius: 16rpx 16rpx 16rpx 16rpx;
    width: 216rpx;
    height: 152rpx;
    margin: 0rpx 10rpx 20rpx 0rpx;
  }

  .datingMaterials_fd6_0_c2 {
    padding: 0rpx 32rpx 20rpx 32rpx;
  }

  .datingMaterials_fd6_0_c1_c1 {
    color: #333333;
    font-size: 28rpx;
    font-weight: 400;
    margin: 0rpx 0rpx 0rpx 16rpx;
  }

  .datingMaterials_fd6_0_c1_c0_0 {
    width: 40rpx;
    height: 40rpx;
    border-radius: 0rpx 0rpx 0rpx 0rpx;
  }

  .datingMaterials_fd6_0_c1_c0 {
    width: 32rpx;
    height: 32rpx;
    border-radius: 0rpx 0rpx 0rpx 0rpx;
  }

  .datingMaterials_fd6_0_c1 {
    padding: 0rpx 32rpx 34rpx 32rpx;
  }

  .datingMaterials_fd6_0_c0_c2 {
    width: 40rpx;
    height: 40rpx;
    border-radius: 0rpx 0rpx 0rpx 0rpx;
  }

  .datingMaterials_fd6_0_c0_c1 {
    color: #333333;
    font-size: 32rpx;
    font-weight: 500;
  }

  .datingMaterials_fd6_0_c0_c0 {
    width: 40rpx;
    height: 40rpx;
  }

  .datingMaterials_fd6_0_c0 {
    padding: 40rpx 32rpx 48rpx 32rpx;
  }

  .datingMaterials_fd6_0 {
    background: #FFFFFF;
    border-radius: 24rpx 24rpx 0rpx 0rpx;
    width: 750rpx;
  }

  .rightBtn {
    background: #EA4459;
    color: #fff;
    border-radius: 24rpx;
    padding: 4rpx 16rpx;
  }

  .bottom_box {
    width: 686rpx;
    height: 56rpx;
    background: rgba(253, 101, 102, 0.1);
    border-radius: 16rpx;
    padding: 0 24rpx;
    margin: 0 0 32rpx 32rpx;

    text {
      font-family: Lato, Lato;
      font-weight: 400;
      font-size: 24rpx;
      color: #FD6566;
    }

    view {
      width: 28rpx;
      height: 28rpx;
      background: #FD6566;
      color: #FFFFFF;
      font-size: 14rpx;
      border-radius: 50%;
    }
  }
  .searchResult_flex_0 {
    background: #fff;
    width: 750rpx;
    height: 88rpx;
    overflow: hidden;
    z-index: 10;
    top: 0rpx;
    background-size: 100% auto !important;
    padding: 0 24rpx;
  }
  .searchResult_fd0_0_c1_c0 {
    font-size: 36rpx;
    font-weight: 500;
    color: #333333;
    margin-left: 32rpx;
  }

  .searchResult_fd0_0_c0_c0 {
    font-size: 36rpx;
    color: #333;
  }

  .searchResult_fd0_0_c0 {
    // width: 50rpx;
    // height: 50rpx;
  }
  .head_img{
    width: 44rpx;
    height: 44rpx;
    margin-right: 32rpx;
  }
  .more_box{
    background: #FFFFFF;
    border-radius: 32rpx 32rpx 0px 0px;
    .more_con{
      padding: 32rpx 0;
      border-bottom: 1rpx solid #eeeeee;
      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      font-size: 32rpx;
      color: #333333;
    }
    .line{
      width: 100%;
      height: 20rpx;
      background: #F8F8FA;
    }
  }
  .userHomepage_flex_1_ijjj {
    background: #fff;
    width: 540rpx;
    border-radius: 16rpx 16rpx 16rpx 16rpx;

    .userHomepage_fd1_0_ijjj {
      font-size: 36rpx;
      font-weight: 700;
      line-height: 32rpx;
      color: #333333;
      margin: 40rpx 0rpx 40rpx 0rpx;
    }

    .userHomepage_fd1_1_ijjj {
      line-height: 52rpx;
      font-size: 32rpx;
      font-weight: 400;
      color: #333333;
      margin: 0rpx 32rpx 0rpx 32rpx;
      text-align: center;
    }

    .userHomepage_fd1_2_ijjj {
      margin: 37rpx 0rpx 0rpx 0rpx;

      .userHomepage_fd1_2_c0_ijjj {
        line-height: 110rpx;
        border-radius: 0rpx 0rpx 0rpx 16rpx;
        font-size: 32rpx;
        background: #fff;
        color: rgba(153, 153, 153, 1);
        border-top: 1px solid #eee;
        font-weight: 500;
        width: 270rpx;
      }

      .userHomepage_fd1_2_c1_ijjj {
        line-height: 110rpx;
        border-radius: 0rpx 0rpx 16rpx 0rpx;
        font-size: 32rpx;
        background: #fff;
        color: rgba(27, 139, 250, 1);
        border-top: 1px solid #eee;
        border-left: 1px solid #eee;
        font-weight: 500;
        width: 270rpx;
      }
    }
  }
  .orderDetail_fd1_5_c0_ijjj {
    border-radius: 50rpx;
    width: 120rpx;
    line-height: 50rpx;
    font-size: 24rpx;
    background: #1B8BFA;
    color: #FFFFFF;
    height: 50rpx;
    font-weight: 400;
  }
  .orderDetail_flex_2_ijjj {
    background: #fff;
    width: 540rpx;
    border-radius: 24rpx;

    .orderDetail_fd2_0_ijjj {
      font-size: 36rpx;
      font-weight: 500;
      line-height: 32rpx;
      color: #212121;
      margin: 32rpx 0rpx 32rpx 0rpx;
    }

    .orderDetail_fd2_1_ijjj {
      width: 100%;
      padding: 0rpx 26rpx 0rpx 26rpx;

      .orderDetail_fd2_1_c0_ijjj {
        background: #F8F8F8;
        background-size: 100% auto;
        border-radius: 8rpx;
        padding: 24rpx;

        .orderDetail_fd2_1_c0_c0_ijjj {
          height: 50rpx;
          font-size: 32rpx;
          color: #333;
        }

        .orderDetail_fd2_1_c0_c1_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 400;
        }
      }

      .orderDetail_fd2_1_c1_ijjj {
        color: #999999;
        font-size: 22rpx;
        font-weight: 400;
        margin: 19rpx 0rpx 0rpx 0rpx;

        .orderDetail_fd2_1_c1_c1_ijjj {
          color: #FA572D;
        }
      }
    }

    .orderDetail_fd2_2_ijjj {
      margin: 37rpx 0rpx 0rpx 0rpx;

      .orderDetail_fd2_2_c0_ijjj {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 0rpx 24rpx;
        font-size: 32rpx;
        background: #fff;
        color: #999999;
        border-top: 1px solid #eee;
        font-weight: 400;
        width: 270rpx;
      }

      .orderDetail_fd2_2_c1_ijjj {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 24rpx 0rpx;
        font-size: 32rpx;
        background: #fff;
        color: #1B8BFA;
        border-top: 1px solid #eee;
        border-left: 1px solid #eee;
        font-weight: 500;
        width: 270rpx;
      }
    }
  }
  .release_flex_1_hief {
    background: #fff;
    width: 540rpx;
    border-radius: 16rpx 16rpx 16rpx 16rpx;

    .release_fd1_0_hief {
      line-height: 52rpx;
      font-size: 32rpx;
      font-weight: 400;
      color: #333333;
      margin: 40rpx 32rpx 32rpx 32rpx;
      text-align: center;
    }

    .release_flex_password_active_fd1_1_hief {
      width: 68rpx;
      height: 68rpx;
      margin: 0rpx 5rpx 0rpx 5rpx;
      border: 1px solid #409EFF;
    }

    .release_flex_password_noActive_fd1_1_hief {
      width: 68rpx;
      height: 68rpx;
      margin: 0rpx 5rpx 0rpx 5rpx;
      border: 1px solid #ccc;
    }

    .release_fd1_2_hief {
      margin: 37rpx 0rpx 0rpx 0rpx;

      .release_fd1_2_c0_hief {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 0rpx 24rpx;
        font-size: 32rpx;
        background: #fff;
        color: rgba(153, 153, 153, 1);
        border-top: 1px solid #eee;
        font-weight: 400;
        width: 270rpx;
      }

      .release_fd1_2_c1_hief {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 24rpx 0rpx;
        font-size: 32rpx;
        background: var(--benbenbtnColor3);
        color: #1B8BFA;
        border-top: 1px solid #eee;
        border-left: 1px solid #eee;
        font-weight: 500;
        width: 270rpx;
      }
    }
  }
  .release_flex_3_hief {
    background: #fff;
    width: 540rpx;
    border-radius: 24rpx;

    .release_fd3_0_hief {
      line-height: 52rpx;
      font-size: 32rpx;
      font-weight: 400;
      color: #333333;
      margin: 91rpx 32rpx 0rpx 32rpx;
      text-align: center;
    }

    .release_fd3_1_hief {
      margin: 88rpx 0rpx 0rpx 0rpx;

      .release_fd3_1_c0_hief {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 0rpx 24rpx;
        font-size: 32rpx;
        background: #fff;
        color: rgba(153, 153, 153, 1);
        border-top: 1px solid #eee;
        font-weight: 400;
        width: 270rpx;
      }

      .release_fd3_1_c1_hief {
        line-height: 94rpx;
        border-radius: 0rpx 0rpx 24rpx 0rpx;
        font-size: 32rpx;
        background: #fff;
        color: #1B8BFA;
        border-top: 1px solid #eee;
        border-left: 1px solid #eee;
        font-weight: 500;
        width: 270rpx;
      }
    }
  }
</style>
