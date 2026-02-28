<template>
  <page-body>
    <view class="page">
      <view class="flex benben-position-layout flex flex-wrap align-center nowOrder_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub nowOrder_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center nowOrder_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  nowOrder_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='nowOrder_fd0_0_c1_c0_ijjj'>{{$t('立即下单')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end nowOrder_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <benben-popup v-model="popupShow1750240365140" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center nowOrder_flex_1_ijjj">
          <text class='nowOrder_fd1_0_ijjj'>{{$t('请输入密码')}}</text>
          <benben-digital-password :box-num='6' mode='password' class-text="flex flex align-center justify-center"
            v-model="pay_password">
            <template #default="{ content, active, index }">
              <view :key="index" v-if="active"
                class="flex align-center justify-center active-digital-password nowOrder_flex_password_active_fd1_1_ijjj">
                {{ content }}
              </view>
              <view :key="index" v-else
                class="flex align-center justify-center nowOrder_flex_password_noActive_fd1_1_ijjj">
                {{ content }}
              </view>
            </template>
          </benben-digital-password>
          <view class='flex flex-wrap align-center nowOrder_fd1_2_ijjj'>
            <button class='nowOrder_fd1_2_c0_ijjj' @tap.stop="popupShow1750240365140=false">{{$t('取消')}}</button>
            <button class='nowOrder_fd1_2_c1_ijjj' @tap.stop="getPassCurrentFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout nowOrder_flex_2_ijjj">
        <view class='flex flex-wrap align-center nowOrder_fd2_0_ijjj'>
          <view class='flex flex-wrap align-center nowOrder_fd2_0_c0_ijjj'>
            <image class='nowOrder_fd2_0_c0_c0_ijjj' mode="aspectFit" :src='expert_info.avatar'></image>
          </view>
          <view class='flex flex-wrap align-center justify-between flex-sub'>
            <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
              <view class='flex flex-wrap align-center nowOrder_fd2_0_c1_c0_c0_ijjj'>
                <text class='nowOrder_fd2_0_c1_c0_c0_c0_ijjj'>{{expert_info.nickname}}</text>
                <view class='flex flex-wrap align-center'>
                  <view class='flex flex-wrap align-center nowOrder_fd2_0_c1_c0_c0_c1_c0_ijjj'
                    v-if="expert_info.sex==2">
                    <image class='nowOrder_fd2_0_c1_c0_c0_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"339.png"'>
                    </image>
                    <text class='nowOrder_fd2_0_c1_c0_c0_c1_c0_c1_ijjj'>{{expert_info.age}}</text>
                  </view>
                  <view class='flex flex-wrap align-center nowOrder_fd2_0_c1_c0_c0_c1_c1_ijjj'
                    v-if="expert_info.sex==1">
                    <image class='nowOrder_fd2_0_c1_c0_c0_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"340.png"'>
                    </image>
                    <text class='nowOrder_fd2_0_c1_c0_c0_c1_c1_c1_ijjj'>{{expert_info.age}}</text>
                  </view>
                </view>
              </view>
              <view class='flex flex-wrap align-center nowOrder_fd2_0_c1_c0_c1_ijjj'>
                <text>ID：</text>
                <text>{{expert_info.identification}}</text>
              </view>
            </view>
            <!--     <view   class='flex flex-wrap align-center'      >
        <image class='nowOrder_fd2_0_c1_c1_c0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"193.png"'></image>
<text class='nowOrder_fd2_0_c1_c1_c1_ijjj'  >{{expert_info.city}}</text>
</view>
 -->
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch nowOrder_fd2_1_ijjj'>
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_1_c0_c0_c0_ijjj'>{{$t('陪玩项目')}}</text>
            </view>
            <view class='flex flex-wrap align-center flex-sub nowOrder_fd2_1_c0_c1_ijjj'>
              <benben-input class='flex-sub nowOrder_fd2_1_c0_c1_c0_ijjj' type="text" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='true'
                placeholder-style="color:rgba(181, 181, 181, 1);font-size:30rpx"
                v-model="item_info.freeserviceitems_service_name" />
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_1_c0_c0_c0_ijjj'>{{$t('单价')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-end flex-sub nowOrder_fd2_1_c0_c1_ijjj'>
              <text class='nowOrder_fd2_1_c1_c1_c0_ijjj'>{{item_info.price}}</text>
              <!-- <text
                class='nowOrder_fd2_1_c1_c1_c0_1_ijjj' v-if=" is_drink=='1'">{{item_info.drink_price}}</text> -->
              <image class='nowOrder_fd2_1_c1_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"345.png"'></image>
              <text class='nowOrder_fd2_1_c1_c1_c2_ijjj'>{{$t('/小时')}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_1_c0_c0_c0_ijjj'>{{$t('开始时间')}}</text>
            </view>
            <view class='flex flex-wrap align-center flex-sub nowOrder_fd2_1_c0_c1_ijjj'
              @tap.stop="afterTime1748943124527=true">
              <benben-input class='flex-sub nowOrder_fd2_1_c0_c1_c0_ijjj' type="text" :placeholder="$t('请选择')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='true'
                placeholder-style="color:rgba(181, 181, 181, 1);font-size:30rpx" v-model="start" />
              <text class='fu-iconfont2  nowOrder_fd2_1_c2_c1_c1_ijjj'>&#xe7f2;</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_1_c0_c0_c0_ijjj'>{{$t('结束时间')}}</text>
            </view>
            <view class='flex flex-wrap align-center flex-sub nowOrder_fd2_1_c0_c1_ijjj'
              @tap.stop="openEndTime">
              <benben-input class='flex-sub nowOrder_fd2_1_c0_c1_c0_ijjj' type="text" :placeholder="$t('请选择')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='true'
                placeholder-style="color:rgba(181, 181, 181, 1);font-size:30rpx" v-model="end" />
              <text class='fu-iconfont2  nowOrder_fd2_1_c2_c1_c1_ijjj'>&#xe7f2;</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-end nowOrder_fd2_1_c4_ijjj' v-if="end">
            <text>{{$t('共')}}</text>
            <text class='nowOrder_fd2_1_c4_c1_ijjj'>{{hours}}</text>
            <text>{{$t('小时')}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch nowOrder_fd2_2_ijjj'
          v-if=" item_info.service_type=='2'">
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_1_c0_c0_c0_ijjj'>{{$t('目的地')}}</text>
            </view>
            <view class='flex flex-wrap align-center flex-sub nowOrder_fd2_2_c0_c1_ijjj'
              @tap.stop="chooseLocation()">
              <benben-input class='flex-sub nowOrder_fd2_1_c0_c1_c0_ijjj' type="text" :placeholder="$t('请选择')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='true'
                placeholder-style="color:rgba(181, 181, 181, 1);font-size:30rpx" v-model="addressInfo.address" />
              <text class='fu-iconfont2  nowOrder_fd2_1_c2_c1_c1_ijjj'>&#xe7f2;</text>
            </view>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch nowOrder_fd2_2_ijjj'
          v-if=" item_info.service_type=='2'">
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_1_c0_c0_c0_ijjj'>{{$t('交通补贴')}}</text>
            </view>
            <view class='flex flex-wrap align-center flex-sub nowOrder_fd2_1_c0_c1_ijjj'>
              <benben-input class='nowOrder_fd2_3_c0_c1_c0_ijjj' type="text" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true'
                placeholder-style="color:rgba(181, 181, 181, 1);font-size:30rpx" @blur="getAllFunc()"
                v-model="lu_price" />
              <text class='nowOrder_fd2_3_c0_c1_c1_ijjj'>{{$t('鲜花')}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between nowOrder_fd2_3_c1_ijjj'>
            <view class='flex flex-wrap align-center'>
              <image class='nowOrder_fd2_3_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"358.png"'></image>
              <text class='nowOrder_fd2_3_c1_c0_c1_ijjj'>{{item_info.distance}}</text>
            </view>
            <text class='nowOrder_fd2_3_c1_c1_ijjj'>{{$t('请根据自身意愿输入')}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch nowOrder_fd2_2_ijjj'>
          <view class='flex flex-wrap align-center justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_4_c0_c0_c0_ijjj'>{{$t('其他备注')}}</text>
            </view>
            <view class='flex flex-wrap align-center flex-sub'>
              <benben-input class='flex-sub nowOrder_fd2_4_c0_c1_c0_ijjj' type="text" :placeholder="$t('请填写您其他要求')"
                confirm-type="done" :maxlength="-1" :adjust-position='true'
                placeholder-style="color:rgba(181, 181, 181, 1);font-size:30rpx" v-model="remark" />
            </view>
          </view>
        </view>
        <!-- <view class='flex flex-direction flex-wrap align-stretch nowOrder_fd2_2_ijjj'>
          <view class='flex flex-direction flex-wrap align-stretch justify-between'>
            <view class='flex flex-wrap align-center'>
              <text class='nowOrder_fd2_4_c0_c0_c0_ijjj'>{{$t('注意事项')}}</text>
            </view>
            <view class='flex flex-wrap align-center flex-sub'>
              <jyf-parser class='nowOrder_fd2_5_c0_c1_c0_ijjj' :html="body | richTextFormat">
              </jyf-parser>
            </view>
          </view>
        </view> -->
        <view class='flex flex-wrap align-center nowOrder_fd2_6_ijjj'>
        </view>
        <view class='flex flex-wrap align-center justify-between nowOrder_fd2_7_ijjj'>
          <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
            <view class='flex flex-wrap align-center nowOrder_fd2_7_c0_c0_ijjj'>
              <text class='nowOrder_fd2_7_c0_c0_c0_ijjj'>{{$t('合计')}}</text>
              <text class='nowOrder_fd2_7_c0_c0_c1_ijjj'>{{all_money}}</text>
              <text>{{$t('鲜花')}}</text>
            </view>
            <view class='flex flex-wrap align-center nowOrder_fd2_7_c0_c1_ijjj'>
              <view class='flex flex-wrap align-center'>
                <view class='flex flex-wrap align-center nowOrder_fd2_7_c0_c0_c0_ijjj'>
                  <text>{{$t('余额：')}}</text>
                  <text class='nowOrder_fd2_7_c0_c1_c0_c0_c1_ijjj'>{{user_money}}</text>
                  <text class='nowOrder_fd2_7_c0_c1_c0_c0_c2_ijjj'>{{$t('鲜花')}}</text>
                </view>
                <text class='nowOrder_fd2_7_c0_c1_c0_c1_ijjj' @tap.stop="handleJumpDiy" data-type="navigateTo"
                  :data-url="`/pages/qbgl/recharge/recharge`">{{$t('充值>')}}</text>
              </view>
            </view>
          </view>
          <button class='nowOrder_fd2_7_c1_ijjj' @tap.stop="getKnow()">{{$t('确认下单')}}</button>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1750240875359" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center nowOrder_flex_3_ijjj">
          <text class='nowOrder_fd3_0_ijjj'>{{$t('是否前往设置支付密码？')}}</text>
          <view class='flex flex-wrap align-center nowOrder_fd3_1_ijjj'>
            <button class='nowOrder_fd3_1_c0_ijjj' @tap.stop="popupShow1750240875359=false">{{$t('取消')}}</button>
            <button class='nowOrder_fd3_1_c1_ijjj' @tap.stop="goSetFunc">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1748943174706" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center nowOrder_flex_4_ijjj">
          <text class='nowOrder_fd4_0_ijjj'>{{$t('今天的发布次数已耗尽，成为会员可获得更多发布次数')}}</text>
          <view class='flex flex-wrap align-center nowOrder_fd4_1_ijjj'>
            <button class='nowOrder_fd4_1_c0_ijjj' @tap.stop="popupShow1748943174706=false">{{$t('取消')}}</button>
            <button class='nowOrder_fd4_1_c1_ijjj'>{{$t('成为会员')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1748942627295" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---拒绝原因flex布局开始-->
        <view class="flex flex-direction align-center benben-flex-layout nowOrder_flex_5_ijjj">
          <text class='nowOrder_fd5_0_ijjj'>{{$t('权益说明')}}</text>

          <scroll-view class='nowOrder_fd5_1_ijjj' :scroll-x='false' :scroll-y='true' :show-scrollbar='false'
            :enhanced="true">
            <view class='flex align-start benben-scroll flex'>
              <jyf-parser class='nowOrder_fd5_1_c0_ijjj' :html="intro | richTextFormat">
              </jyf-parser>
            </view>
          </scroll-view>

          <image class='nowOrder_fd5_2_ijjj' mode="aspectFit" :src='STATIC_URL+"24.png"'></image>
        </view>

        <!---拒绝原因flex布局结束-->

      </benben-popup>
      <!--性别开始 -->
      <benben-picker class="" ref="benbenWritePickerCodepicker6" :visible.sync="pickerDiy1748942464932"
        :label.sync='sex_name' :value.sync='sex_id' :options='sexList' mode='selector' :mask-show='true' :timeout='true'
        :picker-height='88' default-type='value' :default-props='{"label":"name","value":"value"}'>
        <template #picker-header>
          <view class='flex flex-wrap align-center justify-between nowOrder_picker6_0_ijjj'>
            <text class='nowOrder_picker6_0_c0_ijjj'
              @tap="$refs.benbenWritePickerCodepicker6.cancel()">{{$t('取消')}}</text>
            <text class='nowOrder_picker6_0_c1_ijjj'>{{$t('性别要求')}}</text>
            <text class='nowOrder_picker6_0_c2_ijjj'
              @tap="$refs.benbenWritePickerCodepicker6.pickerConfirm()">{{$t('确定')}}</text>
          </view>
        </template>
      </benben-picker>
      <!--性别结束 -->
      <benben-popup v-model="popupShow1748942317173" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局3flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center benben-flex-layout nowOrder_flex_7_ijjj">
          <image class='nowOrder_fd7_0_ijjj' mode="aspectFit" :src='STATIC_URL+"359.png"'></image>
          <text class='nowOrder_fd7_1_ijjj'>{{$t('支付成功')}}</text>
          <text class='nowOrder_fd7_2_ijjj' @tap.stop="handleJumpDiy" data-type="switchTab"
            :data-url="`/pages/tabBar/homepage/homepage`">{{$t('知道了')}}</text>
        </view>

        <!---flex布局3flex布局结束-->

      </benben-popup>
      <!--开始时间开始 -->
      <!-- <benben-after-time-popup :date-time.sync='start' @change="chooseTimeFunc($event,1)" z-index='99'
        :is-show-now='true' title='开始时间' now-text='' expand='5' start-time='09:00' end-time='18:00' time-interval='30'
        v-model="afterTime1748943124527"></benben-after-time-popup> -->
      <benben-after-time-popup :date-time.sync='start' @change="chooseTimeFunc($event,1)" z-index='99' ref="startPopup"
        :hours="hours" :is-show-now='false' title='开始时间' now-text='' expand='5' start-time='00:00' end-time='24:00'
        time-interval='30' :multiple="false" :showTimeRange="false"
        v-model="afterTime1748943124527"></benben-after-time-popup>
      <!--开始时间结束 -->
      <!--结束时间开始 -->
      <!-- <benben-after-time-popup :date-time.sync='end' @change="chooseTimeFunc($event,2)" z-index='99' :is-show-now='true'
        title='结束时间' now-text='' expand='5' start-time='09:00' end-time='18:00' time-interval='30'
        v-model="afterTime1748943302735"></benben-after-time-popup> -->
      <benben-after-time-popup :date-time.sync='end' @change="chooseTimeFunc($event,2)" z-index='99' ref="endPopup"
        :hours="hours" :is-show-now='false' title='结束时间' now-text='' expand='5' end-time='24:00' time-interval='30'
        :multiple="false" :showTimeRange="false" :start-time='start_time' :start_date="start_date" :start_all="start"
        v-model="afterTime1748943302735"></benben-after-time-popup>
      <!--结束时间结束 -->

      <benben-popup v-model="zhuyiPopup" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局3flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center benben-flex-layout nowOrder_flex_7_ijjj">
          <text class='nowOrder_fd7_1_ijjj' style="margin: 32rpx 0 24rpx 0;">{{$t('提示')}}</text>
          <scroll-view scroll-y="true" class="flex align-start justify-start" style="height: 300rpx;">
            <view class="flex align-start justify-start" style="padding: 0 24rpx;">
              <jyf-parser class='nowOrder_fd5_1_c0_ijjj' :html="body | richTextFormat">
              </jyf-parser>
            </view>
          </scroll-view>
          <text class='nowOrder_fd7_2_ijjj' @tap.stop="getnq8340cd931574Func">{{$t('我已知晓')}}</text>
        </view>

        <!---flex布局3flex布局结束-->

      </benben-popup>
    </view>
  </page-body>
</template>
<script>
  // 高德地图sdk
  import amapFile from '@/libs/amap-wx.js';
  import Dayjs from '@/libs/day.js'
  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},


    data() {
      return {
        zhuyiPopup: false,
        "afterTime1748943302735": false,
        "afterTime1748943124527": false,
        "popupShow1748942317173": false,
        "pickerDiy1748942464932": false,
        "popupShow1748942627295": false,
        "popupShow1748943174706": false,
        "popupShow1750240875359": false,
        "popupShow1750240365140": false,
        "body": "富文本",
        "sexList": [{
          "id": "0",
          "name": "不限"
        }, {
          "id": "1",
          "name": "男"
        }, {
          "id": "2",
          "name": "女"
        }],
        "sex_id": "",
        "sex_name": "",
        "intro": "说明富文本",
        "start_time": "",
        "end_time": "",
        /** item_info【服务项目信息】
         *   expert_info【达人详情】 **/
        "dataInfo": {
          /** city【城市】
           *   identification【身份 id】
           *   sex【性别 1 男 2 女】
           *   nickname【昵称】
           *   avatar【头像】 **/
          "expert_info": [],
          /** service_type【1 线上 2 线下】
           *   drink_price【喝酒金额】
           *   price【不喝酒金额】
           *   freeserviceitems_service_name【服务项目名称】 **/
          "item_info": []
        },
        /** city【城市】
         *   identification【身份 id】
         *   sex【性别 1 男 2 女】
         *   nickname【昵称】
         *   avatar【头像】 **/
        "expert_info": {
          "avatar": "",
          "nickname": "",
          "sex": "",
          "identification": "",
          "city": ""
        },
        /** service_type【1 线上 2 线下】
         *   drink_price【喝酒金额】
         *   price【不喝酒金额】
         *   freeserviceitems_service_name【服务项目名称】 **/
        "item_info": {
          "freeserviceitems_service_name": "",
          "price": "",
          "drink_price": "",
          "service_type": 0
        },
        "is_drink": "0",
        /** longitude【经度(lon)】
         *   latitude【纬度(lat)】
         *   address【详细地址】
         *   name【位置名称】 **/
        "addressInfo": {
          "name": "",
          "address": "",
          "latitude": "",
          "longitude": ""
        },
        "start_date": "",
        "end_date": "",
        "start": "",
        "end": "",
        /** baoxianMoney【保险金额】
         *   web_site_copyright【版权信息】
         *   web_site_email【公司邮箱】
         *   web_site_bgimg【联系我们背景图】
         *   web_site_address【公司地址】
         *   time【工作时间】
         *   tel【客服电话】 **/
        "baoxianMoney": {
          "tel": "",
          "time": "",
          "web_site_address": "",
          "web_site_bgimg": "",
          "web_site_email": "",
          "web_site_copyright": ""
        },
        /** user_money【余额】 **/
        "user_money": "",
        "remark": "",
        /** service_money【送花预算】 **/
        "service_money": "",
        /** contact【联系方式】 **/
        "contact": "",
        /** lu_price【交通补贴】 **/
        "lu_price": "",
        /** falg【0未设置支付密码1已设置】 **/
        "falg": 0,
        "all_money": "",
        "pay_password": "",
        "payInfo": [],
        "order_sn": "",
        "daren_id": "1",
        "aid": "1",
        hours: 0,
        myAmapFun: null, // 高德地图实例
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        daren_id,
        aid
      } = options
      if (daren_id !== undefined) this.daren_id = daren_id
      if (aid !== undefined) this.aid = aid
      // 初始化高德地图SDK,记得换成自己的key
      this.myAmapFun = new amapFile.AMapWX({
      	key: '24709b8565c985f0f1e9ae53fed5b492'
      });
      this.getwq8521ba771db9Func()
      this.getxc41568f1b6f87Func()
      // this.getju4534cbb2c352Func()

    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      this.getav36d04052bb00Func()
    },
    onHide() {


    },
    onResize() {

    },
    onPullDownRefresh() {

    },
    onReachBottom(e) {

    },
    onPageScroll(e) {

    },
    methods: {
      /**
       * @func 地图选点
       */
      chooseLocation() {
      	uni.chooseLocation({
      		success: (res) => {
      			console.log(res, '地图');
            // this.addressInfo.name = res.address
            // this.addressInfo.address = res.address
            // this.addressInfo.longitude = res.longitude
            // this.addressInfo.latitude = res.latitude
            // return false
      			this.myAmapFun.getRegeo({
      				location: res.longitude + ',' + res.latitude,
      				success: (data) => {
      					//成功回调
      					console.log('sdk回调', data);
      					let regeoData = data[0].regeocodeData.addressComponent;
      					this.province = regeoData.province;
      					this.city = Array.isArray(regeoData.city) && (regeoData.city
      						.length == 0) ? regeoData.province : regeoData.city;
      					this.district = regeoData.district;
      					// 详细地址是否含有省市区
      					let addr = this.province + this.city + this.district;
      					// 直辖市
      					if (this.province == this.city) addr = this.province + this
      						.district;
      					let addrInfo = res.address;
      					if (addrInfo.startsWith(addr)) addrInfo = addrInfo.replace(addr,
      						'');
      					if (addrInfo != res.name) this.address = addrInfo + res.name;
      					else this.address = addrInfo;
      					this.lng = res.longitude
      					this.lat = res.latitude
                this.addressInfo.name = res.name
                this.addressInfo.address = addr+addrInfo
                this.addressInfo.longitude = res.longitude
                this.addressInfo.latitude = res.latitude
                console.log('this.addressInfo',this.addressInfo);
      				},
      				fail: (info) => {
      					//失败回调
      					console.log(info)
      				}
      			})
      		}
      	})
      },
      openEndTime(){
        if(!this.start){
          return this.$message.info('请先选择开始时间')
        }else{
          this.afterTime1748943302735=true
        }
      },
      //去设置支付密码
      goSetFunc() {
        this.popupShow1750240875359 = false;
        this.$urouter.navigateTo(`/pages/zfmk/paymentPass/paymentPass`);
      },
      //选择时间
      chooseTimeFunc(e, type) {
        if (type == '1') {
          console.log('eee', e)
          this.start_time = e.value.split(" ")[1]
          this.start_date = e.value.split(" ")[0]
          this.end = ''
          this.end_date = ''
          this.end_time = ''
          this.$refs.endPopup.initTimeFn()

        } else {
          // const selected = new Date(this.end).getTime();
          // const threshold = new Date(this.start).getTime() + 10800000;

          // if (selected < threshold) {
          //   uni.showModal({
          //     title: '提示',
          //     content: `请至少选择`+this.start+'之后三小时',
          //     showCancel: false
          //   });
          //   this.end = ''
          //   return false
          // }
          this.end_time = e.value.split(" ")[1]
          this.end_date = e.value.split(" ")[0]
          this.hours = Dayjs(this.end).diff(Dayjs(this.start), 'minute') / 60
          console.log('this.hours', this.hours);
          this.getAllFunc()

        }
      },


      //下单时获取达人的服务项目详情
      async getwq8521ba771db9Func() {
        let lat = uni.getStorageSync('lat')
        let lng = uni.getStorageSync('lng')
        //请求方法
        //数据验证


        let dataexpert_info = await this.$api.post(global.apiUrls.post68521ba771db9, {
          freeexpertlist_id: this.daren_id,
          freeserviceitems_id: this.aid,
          lat: lat,
          lng: lng
        });

        if (dataexpert_info.data.code != 1) {
          this.$message.info(dataexpert_info.data.msg);
          return
        }
        let infoexpert_info = dataexpert_info.data;
        this.expert_info = infoexpert_info.data.expert_info,
          this.item_info = infoexpert_info.data.item_info
        this.all_money = this.item_info.price

      },
      //系统文章--获取系统单页内容
      async getxc41568f1b6f87Func() {
        //请求方法
        //数据验证


        let databody = await this.$api.get(global.apiUrls.post641568f1b6f87, {
          column_id: '27'
        });

        if (databody.data.code != 1) {
          this.$message.info(databody.data.msg);
          return
        }
        let infobody = databody.data;
        this.body = infobody.data.content

      },
      //地图选点
      async getChooseLocationFunc() {
        this.addressInfo = await this.syncUniApi('chooseLocation')
      },
      // //选择时间
      // chooseTimeFunc(e, type) {
      //   if (type == '1') {
      //     console.log('eee', e)
      //     this.start_time = e.value.split(" ")[1]
      //     this.start_date = e.value.split(" ")[0]

      //   } else {
      //     this.end_time = e.value.split(" ")[1]
      //     this.end_date = e.value.split(" ")[0]

      //   }
      // },
      //系统配置-获取系统配置参数
      async getju4534cbb2c352Func() {
        //请求方法
        //数据验证


        let databaoxianMoney = await this.$api.get(global.apiUrls.post64534cbb2c352, {
          code: 'insure_fee'
        });

        if (databaoxianMoney.data.code != 1) {
          this.$message.info(databaoxianMoney.data.msg);
          return
        }
        let infobaoxianMoney = databaoxianMoney.data;
        this.baoxianMoney = infobaoxianMoney.data

        this.all_money = this.baoxianMoney
      },
      //钱包-钱包主页
      async getav36d04052bb00Func() {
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
      //去设置支付密码
      goSetFunc() {
        this.popupShow1750240875359 = false;
        this.$urouter.navigateTo(`/pages/zfmk/paymentPass/paymentPass`);
      },
      getKnow(){
        if (!validate(this.start, 'require')) {
          this.$message.info(this.$t('请选择开始时间'));
          return false;
        }
        if (!validate(this.end, 'require')) {
          this.$message.info(this.$t('请选择结束时间'));
          return false;
        }
        if (this.item_info.service_type == '2') {
          if (!validate(this.addressInfo.address, 'require')) {
            this.$message.info(this.$t('请选择目的地'));
            return false;
          }
          if (!validate(this.lu_price, 'require')) {
            this.$message.info(this.$t('请输入交通补贴'));
            return false;
          }
        }
        if (Number(this.user_money) < Number(this.all_money)) {
          return this.$message.info('余额不足 请先充值')
        }
        this.zhuyiPopup = true
      },
      //操作服务订单列表
      async getnq8340cd931574Func() {
        this.zhuyiPopup = false

        //请求方法
        //数据验证


        let datapayInfo = await this.$api.post(global.apiUrls.post68340cd931574, {
          start_date: this.start_date,
          address: this.addressInfo.name,
          remark: this.remark,
          freeserviceitems_id: this.aid,
          freeexpertlist_id: this.daren_id,
          address_address: this.addressInfo.address,
          address_lat: this.addressInfo.latitude,
          address_lng: this.addressInfo.longitude,
          end_date: this.end_date,
          service_start: this.start_time,
          service_over: this.end_time,
          service_money: this.service_money,
          lu_price: this.lu_price,
          is_drink: this.is_drink,
          contact: this.contact
        });

        if (datapayInfo.data.code != 1) {
          this.$message.info(datapayInfo.data.msg);
          return
        }
        let infopayInfo = datapayInfo.data;
        this.payInfo = infopayInfo.data

        this.getwaf64a4d364b44Func()
        this.order_sn = this.payInfo.order_sn
      },
      //订单支付-检测支付密码
      async getwaf64a4d364b44Func() {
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

        if (this.falg == '1') {
          this.popupShow1750240365140 = true;
        } else {
          this.popupShow1750240875359 = true;
        }
      },
      //鲜花总计计算
      getAllFunc() {
        this.all_money = Number(this.item_info.price)*this.hours + Number(this.lu_price)
      },
      //验证支付密码是否正确
      async getPassCurrentFunc() {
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


        this.getsy41ea9f00a6aeFunc()
        this.popupShow1750240365140 = false;
        this.popupShow1748942317173 = true;
      },
      //订单-余额支付
      async getsy41ea9f00a6aeFunc() {
        //请求方法
        //数据验证


        let data641ea9f00a6ae = await this.$api.post(global.apiUrls.post641ea9f00a6ae, {
          order_sn: this.order_sn,
          pay_password: this.pay_password
        });

        if (data641ea9f00a6ae.data.code != 1) {
          this.$message.info(data641ea9f00a6ae.data.msg);
          return
        }
        let info641ea9f00a6ae = data641ea9f00a6ae.data;


      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('327.png')) no-repeat;
    background-size: 100% auto;

    .nowOrder_flex_7_ijjj {
      width: 540rpx;
      height: 499rpx;
      background: #FFFFFF;
      border-radius: 24rpx;

      .nowOrder_fd7_0_ijjj {
        width: 250rpx;
        height: 180rpx;
        border-radius: 0rpx;
        margin: 69rpx 0rpx 42rpx 0rpx;
      }

      .nowOrder_fd7_1_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
        margin: 0rpx 0rpx 32rpx 0rpx;
      }

      .nowOrder_fd7_2_ijjj {
        color: rgba(255, 255, 255, 1);
        font-size: 32rpx;
        font-weight: 500;
        border-radius: 49rpx 49rpx 49rpx 49rpx;
        background: #1B8BFA;
        width: 328rpx;
        height: 72rpx;
        text-align: center;
        line-height: 72rpx;
      }
    }

    .nowOrder_picker6_0_ijjj {
      padding: 0rpx 32rpx 0rpx 32rpx;
      line-height: 88rpx;
      border-radius: 25rpx 25rpx 0rpx 0rpx;
      border-bottom: 1px solid #eee;
      background: #fff;
      background-size: 100% auto !important;

      .nowOrder_picker6_0_c0_ijjj {
        color: #999999;
        font-size: 32rpx;
        font-weight: 400;
      }

      .nowOrder_picker6_0_c1_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
      }

      .nowOrder_picker6_0_c2_ijjj {
        color: #8262F6;
        font-size: 32rpx;
        font-weight: 500;
      }
    }

    .nowOrder_flex_5_ijjj {
      border-radius: 24rpx;
      background: rgba(255, 255, 255, 1);
      padding: 40rpx 24rpx 24rpx 24rpx;
      width: 616rpx;
      position: relative;

      .nowOrder_fd5_0_ijjj {
        line-height: 44rpx;
        font-size: 32rpx;
        font-weight: 500;
        color: #333333;
        margin: 0rpx 0rpx 16rpx 0rpx;
      }

      .nowOrder_fd5_1_ijjj {
        touch-action: none;
        height: 338rpx;
        width: 100%;
      }

      .nowOrder_fd5_2_ijjj {
        width: 56rpx;
        height: 56rpx;
        border-radius: 0rpx;
        position: absolute;
        bottom: -80rpx;
      }
    }

    .nowOrder_flex_4_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .nowOrder_fd4_0_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 70rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .nowOrder_fd4_1_ijjj {
        margin: 37rpx 0rpx 0rpx 0rpx;

        .nowOrder_fd4_1_c0_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 0rpx 16rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .nowOrder_fd4_1_c1_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 16rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: #8262F6;
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 270rpx;
        }
      }
    }

    .nowOrder_flex_3_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .nowOrder_fd3_0_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 91rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .nowOrder_fd3_1_ijjj {
        margin: 88rpx 0rpx 0rpx 0rpx;

        .nowOrder_fd3_1_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(153, 153, 153, 1);
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .nowOrder_fd3_1_c1_ijjj {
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

    .nowOrder_flex_2_ijjj {
      padding: 0rpx 24rpx 0rpx 24rpx;

      .nowOrder_fd2_0_ijjj {
        background: #FFFFFF;
        background-size: 100% auto;
        border-radius: 24rpx;
        padding: 24rpx;
        margin: 37rpx 0rpx 0rpx 0rpx;

        .nowOrder_fd2_0_c0_ijjj {
          margin: 0rpx 20rpx 0rpx 0rpx;

          .nowOrder_fd2_0_c0_c0_ijjj {
            width: 113rpx;
            height: 113rpx;
            border-radius: 16rpx;
          }
        }

        .nowOrder_fd2_0_c1_c0_c0_ijjj {
          margin: 0rpx 0rpx 29rpx 0rpx;

          .nowOrder_fd2_0_c1_c0_c0_c0_ijjj {
            color: #333333;
            font-size: 30rpx;
            font-weight: 500;
          }

          .nowOrder_fd2_0_c1_c0_c0_c1_c0_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(248, 103, 157, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 120rpx 0rpx 16rpx;

            .nowOrder_fd2_0_c1_c0_c0_c1_c0_c1_ijjj {
              color: #F8679D;
              font-size: 20rpx;
              font-weight: 400;
            }
          }

          .nowOrder_fd2_0_c1_c0_c0_c1_c1_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(28, 138, 250, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 0rpx 0rpx 16rpx;

            .nowOrder_fd2_0_c1_c0_c0_c1_c1_c1_ijjj {
              color: #1C8AFA;
              font-size: 20rpx;
              font-weight: 400;
            }
          }
        }

        .nowOrder_fd2_0_c1_c0_c1_ijjj {
          color: #777777;
          font-size: 28rpx;
          font-weight: 400;
        }

        .nowOrder_fd2_0_c1_c1_c0_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 0rpx;
          margin: 0rpx 8rpx 0rpx 0rpx;
        }

        .nowOrder_fd2_0_c1_c1_c1_ijjj {
          color: #A4A5AF;
          font-size: 22rpx;
          font-weight: 400;
        }
      }

      .nowOrder_fd2_1_ijjj {
        margin: 36rpx 0rpx 0rpx 0rpx;
        background: #FFFFFF;
        box-shadow: 0rpx 0rpx 24rpx 1rpx rgba(0, 0, 0, 0.03);
        border-radius: 16rpx;
        padding: 0rpx 24rpx 0rpx 24rpx;

        .nowOrder_fd2_1_c4_ijjj {
          color: #666666;
          font-size: 24rpx;
          font-weight: 500;
          margin: 0rpx 0rpx 32rpx 0rpx;

          .nowOrder_fd2_1_c4_c1_ijjj {
            color: rgba(27, 139, 250, 1);
          }
        }
      }

      .nowOrder_fd2_6_ijjj {
        width: 100%;
        height: 200rpx;
      }

      .nowOrder_fd2_7_ijjj {
        background: #FFFFFF;
        background-size: 100% auto;
        position: fixed;
        left: 0rpx;
        bottom: calc(0rpx + var(--benben-window-bottom, 0px));
        width: 100%;
        height: 156rpx;
        padding: 0rpx 30rpx 0rpx 30rpx;

        .nowOrder_fd2_7_c0_c0_ijjj {
          color: #A1A1A1;
          font-size: 28rpx;
          font-weight: 400;
          margin: 0rpx 0rpx 20rpx 0rpx;

          .nowOrder_fd2_7_c0_c0_c1_ijjj {
            color: #FA572D;
            font-size: 40rpx;
            font-weight: 700;
          }
        }

        .nowOrder_fd2_7_c0_c1_ijjj {
          color: #A1A1A1;
          font-size: 28rpx;
          font-weight: 400;

          .nowOrder_fd2_7_c0_c1_c0_c1_ijjj {
            color: #1B8BFA;
            font-size: 28rpx;
            font-weight: 700;
            margin: 0rpx 0rpx 0rpx 40rpx;
          }
        }

        .nowOrder_fd2_7_c1_ijjj {
          border-radius: 44rpx 44rpx 44rpx 44rpx;
          width: 260rpx;
          line-height: 80rpx;
          font-size: 28rpx;
          background: #1B8BFA;
          color: #FFFFFF;
          height: 80rpx;
          font-weight: 500;
        }
      }
    }

    .nowOrder_fd2_0_c1_c0_c0_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .nowOrder_fd2_1_c0_c0_c0_ijjj {
      color: #333333;
      font-size: 30rpx;
      font-weight: 400;
    }

    .nowOrder_fd2_1_c0_c1_ijjj {
      padding: 32rpx 0rpx 32rpx 0rpx;
    }

    .nowOrder_fd2_1_c0_c1_c0_ijjj {
      height: 50rpx;
      text-align: right;
      font-size: 30rpx;
      color: rgba(181, 181, 181, 1);
    }

    .nowOrder_fd2_1_c1_c1_c0_ijjj {
      color: #FE6718;
      font-size: 36rpx;
      font-weight: 700;
    }

    .nowOrder_fd2_1_c1_c1_c0_1_ijjj {
      color: #CF8234;
      font-size: 40rpx;
      font-weight: 700;
    }

    .nowOrder_fd2_1_c1_c1_c1_ijjj {
      width: 30rpx;
      height: 30rpx;
      border-radius: 0rpx;
      margin: 0rpx 19rpx 0rpx 10rpx;
    }

    .nowOrder_fd2_1_c1_c1_c2_ijjj {
      color: #110B22;
      font-size: 22rpx;
      font-weight: 400;
    }

    .nowOrder_fd2_1_c2_c1_c1_ijjj {
      color: rgba(181, 181, 181, 1);
      font-size: 28rpx;
      margin: 0rpx 0rpx 0rpx 13rpx;
    }

    .nowOrder_fd2_2_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      border-radius: 24rpx;
      padding: 28rpx 32rpx 28rpx 32rpx;
      margin: 24rpx 0rpx 0rpx 0rpx;

      .nowOrder_fd2_2_c0_c1_ijjj {
        padding: 32rpx 0rpx 32rpx 32rpx;
      }
    }

    .nowOrder_fd2_3_c0_c1_c0_ijjj {
      // height: 50rpx;
      font-size: 30rpx;
      color: rgba(181, 181, 181, 1);
      border-radius: 16rpx 16rpx 16rpx 16rpx;
      background: #E7EFFC;
      width: 164rpx;
      padding: 11rpx 20rpx 11rpx 20rpx;
      margin: 0rpx 0rpx 0rpx auto;
    }

    .nowOrder_fd2_3_c0_c1_c1_ijjj {
      color: #333333;
      font-size: 30rpx;
      font-weight: 400;
      margin: 0rpx 0rpx 0rpx 32rpx;
    }

    .nowOrder_fd2_3_c1_ijjj {
      margin: 0rpx 0rpx 32rpx 0rpx;

      .nowOrder_fd2_3_c1_c0_c0_ijjj {
        width: 20rpx;
        height: 22rpx;
        border-radius: 0rpx;
        margin: 0rpx 8rpx 0rpx 0rpx;
      }

      .nowOrder_fd2_3_c1_c0_c1_ijjj {
        font-size: 22rpx;
        font-weight: 500;
      }

      .nowOrder_fd2_3_c1_c1_ijjj {
        color: #1B8BFA;
        font-size: 22rpx;
        font-weight: 500;
      }
    }

    .nowOrder_fd2_4_c0_c0_c0_ijjj {
      color: #333333;
      font-size: 30rpx;
      font-weight: 400;
      margin: 0rpx 24rpx 0rpx 0rpx;
    }

    .nowOrder_fd2_4_c0_c1_c0_ijjj {
      height: 50rpx;
      font-size: 30rpx;
      color: rgba(181, 181, 181, 1);
    }

    .nowOrder_fd2_7_c0_c0_c0_ijjj {
      color: #A1A1A1;
      font-size: 24rpx;
      font-weight: 400;
    }

    .nowOrder_fd2_7_c0_c1_c0_c0_c1_ijjj {
      color: #666666;
      font-weight: 700;
      font-size: 28rpx;
      margin: 0rpx 8rpx 0rpx 8rpx;
    }

    .nowOrder_fd2_7_c0_c1_c0_c0_c2_ijjj {
      color: #666666;
      font-size: 28rpx;
      font-weight: 700;
    }

    .nowOrder_flex_1_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .nowOrder_fd1_0_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 40rpx 32rpx 32rpx 32rpx;
        text-align: center;
      }

      .nowOrder_flex_password_active_fd1_1_ijjj {
        width: 68rpx;
        height: 68rpx;
        margin: 0rpx 5rpx 0rpx 5rpx;
        border: 1px solid #409EFF;
      }

      .nowOrder_flex_password_noActive_fd1_1_ijjj {
        width: 68rpx;
        height: 68rpx;
        margin: 0rpx 5rpx 0rpx 5rpx;
        border: 1px solid #ccc;
      }

      .nowOrder_fd1_2_ijjj {
        margin: 37rpx 0rpx 0rpx 0rpx;

        .nowOrder_fd1_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(153, 153, 153, 1);
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .nowOrder_fd1_2_c1_ijjj {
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

    .nowOrder_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('327.png')) no-repeat;
      background-size: 100% auto !important;

      .nowOrder_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .nowOrder_fd0_0_c1_c0_ijjj {
          color: var(--benbenFontColor3);
          font-size: 33rpx;
          font-weight: 500;
        }
      }
    }

    .nowOrder_fd0_0_c0_ijjj {
      width: 120rpx;

      .nowOrder_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: var(--benbeniconColor4);
      }
    }
  }

  ::v-deep .nowOrder_fd5_1_c0_ijjj {
    width: 100%;
    color: #999999;
  }

  ::v-deep .nowOrder_fd2_5_c0_c1_c0_ijjj {
    width: 100%;
    color: #B5B5B5;
    font-size: 28rpx;
  }
</style>
