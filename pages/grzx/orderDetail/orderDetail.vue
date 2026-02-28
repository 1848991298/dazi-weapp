<template>
  <page-body>
    <view class="page">
      <!-- #ifndef H5 -->
      <view class="flex benben-position-layout flex flex-wrap align-center orderDetail_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub orderDetail_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center orderDetail_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  orderDetail_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='orderDetail_fd0_0_c1_c0_ijjj'>{{$t('订单详情')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end orderDetail_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!-- #endif -->

      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout orderDetail_flex_1_ijjj">
        <view class='flex flex-direction flex-wrap align-stretch justify-between orderDetail_fd1_0_ijjj'>
          <text class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='1'">{{$t('待接单')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='2'">{{$t('待服务')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='3'">{{$t('服务中')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj'
            v-if=" dataInfo.order_status=='4' || dataInfo.order_status=='5'">{{$t('已完成')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='6'">{{$t('已拒单')}}</text><text
            class='orderDetail_fd1_0_c0_ijjj' v-if=" dataInfo.order_status=='7'">{{$t('已取消')}}</text>
          <view class='flex flex-wrap align-center orderDetail_fd1_0_c1_ijjj' v-if=" dataInfo.order_status=='1'">
            <benben-countdown class=' orderDetail_fd1_0_c1_c0_ijjj' :show-day='false' :show-hour='true'
              :show-minute='true' :show-second='true' :time-type='false' :type='1' :count-time="dataInfo.accept_surplus">

              <benben-countdown-item date-type="h" class='orderDetail_fd1_0_c1_c0_c2_ijjj'></benben-countdown-item>

              <text class='orderDetail_fd1_0_c1_c0_c2_ijjj'>:</text>

              <benben-countdown-item date-type="i" class='orderDetail_fd1_0_c1_c0_c2_ijjj'></benben-countdown-item>

              <text class='orderDetail_fd1_0_c1_c0_c2_ijjj'>:</text>

              <benben-countdown-item date-type="s" class='orderDetail_fd1_0_c1_c0_c2_ijjj'></benben-countdown-item>

              <text class='orderDetail_fd1_0_c1_c0_c2_ijjj'></text>

            </benben-countdown>
            <text class='orderDetail_fd1_0_c1_c0_c2_ijjj'>{{$t('后陪玩未接单自动取消')}}</text>
          </view>
        </view>
        <view class='flex flex-wrap align-center orderDetail_fd1_1_ijjj'>
          <image class='orderDetail_fd1_1_c0_ijjj' mode="aspectFit" :src='dataInfo. expert_info. avatar'></image>
          <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
            <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_c0_ijjj'>
              <text class='orderDetail_fd1_1_c1_c0_c0_ijjj'>{{dataInfo. expert_info. nickname}}</text>
              <view class='flex flex-wrap align-center'>
                <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_c0_c1_c0_ijjj'
                  v-if=" dataInfo.expert_info.sex=='2'">
                  <image class='orderDetail_fd1_1_c1_c0_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"339.png"'>
                  </image>
                  <text class='orderDetail_fd1_1_c1_c0_c1_c0_c1_ijjj'>{{dataInfo. expert_info.age}}</text>
                </view>
                <view class='flex flex-wrap align-center orderDetail_fd1_1_c1_c0_c1_c1_ijjj'
                  v-if=" dataInfo.expert_info. sex!='2'">
                  <image class='orderDetail_fd1_1_c1_c0_c1_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"340.png"'>
                  </image>
                  <text class='orderDetail_fd1_1_c1_c0_c1_c1_c1_ijjj'>{{dataInfo.expert_info.age}}</text>
                </view>
              </view>
            </view>
            <view class='flex flex-wrap align-center' v-if="dataInfo.expert_info.city">
              <view class='flex flex-wrap align-center'>
                <image class='orderDetail_fd1_1_c1_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"358.png"'></image>
                <text class='orderDetail_fd1_1_c1_c1_c0_c1_ijjj'>{{dataInfo.expert_info.city}}</text>
              </view>
            </view>
          </view>
          <image class='orderDetail_fd1_1_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"363.png"' @tap.stop="createdSession"></image>
          <image class='orderDetail_fd1_1_c3_ijjj' mode="aspectFill" :src='STATIC_URL+"364.png"' @tap.stop="call"></image>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd1_2_ijjj'>
          <view class='flex flex-wrap align-center orderDetail_fd1_2_c0_ijjj'>
            <text class='orderDetail_fd1_2_c0_c0_ijjj'>{{$t('搭子项目：')}}</text>
            <text class='orderDetail_fd1_2_c0_c1_ijjj'>{{dataInfo. service_name}}</text>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_2_c0_ijjj'>
            <text class='orderDetail_fd1_2_c0_c0_ijjj'>{{$t('开始时间：')}}</text>
            <text class='orderDetail_fd1_2_c0_c1_ijjj'>{{dataInfo. start_date}}</text>
            <text class='orderDetail_fd1_2_c1_c2_ijjj'>{{dataInfo. service_start}}</text>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_2_c0_ijjj'>
            <text class='orderDetail_fd1_2_c0_c0_ijjj'>{{$t('结束时间：')}}</text>
            <text class='orderDetail_fd1_2_c0_c1_ijjj'>{{dataInfo. end_date}}</text>
            <text class='orderDetail_fd1_2_c1_c2_ijjj'>{{dataInfo. service_over}}</text>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_2_c0_ijjj'>
            <text class='orderDetail_fd1_2_c0_c0_ijjj'>{{$t('目的地：')}}</text>
            <text class='orderDetail_fd1_2_c0_c1_ijjj'>{{dataInfo.address}}</text>
            <image class='orderDetail_fd1_2_c3_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"365.png"' @tap.stop="navigation"></image>
          </view>
          <view class='flex flex-wrap align-center orderDetail_fd1_2_c0_ijjj'>
            <text class='orderDetail_fd1_2_c0_c0_ijjj'>{{$t('其他备注：')}}</text>
            <text class='orderDetail_fd1_2_c0_c1_ijjj'>{{dataInfo.remark || '无'}}</text>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd1_3_ijjj'>
          <view class='flex flex-wrap align-center justify-between orderDetail_fd1_3_c0_ijjj'>
            <text class='orderDetail_fd1_2_c0_c1_ijjj'>{{$t('订单费用')}}</text>
            <view class='flex flex-wrap align-center orderDetail_fd1_3_c0_c1_ijjj'>
              <text>{{dataInfo.service_money}}</text>
              <text>{{$t('鲜花')}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between orderDetail_fd1_3_c1_ijjj'>
            <text class='orderDetail_fd1_2_c0_c1_ijjj'>{{$t('交通补贴')}}</text>
            <view class='flex flex-wrap align-center orderDetail_fd1_3_c0_c1_ijjj'>
              <text>{{dataInfo.lu_price}}</text>
              <text>{{$t('鲜花')}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-end orderDetail_fd1_3_c2_ijjj'>
            <text class='orderDetail_fd1_3_c2_c0_ijjj'>{{$t('合计')}}</text>
            <text class='orderDetail_fd1_3_c2_c1_ijjj'>{{dataInfo. order_money}}</text>
            <image class='orderDetail_fd1_3_c2_c2_ijjj' mode="aspectFill" :src='STATIC_URL+"345.png"'></image>
          </view>
        </view>
        <view class='flex flex-wrap align-center orderDetail_fd1_4_ijjj'>
        </view>
        <view class='flex flex-wrap align-center justify-end orderDetail_fd1_5_ijjj'>
          <button class='orderDetail_fd1_5_c0_ijjj' @tap.stop="openPopupFunc(4)"
            v-if=" dataInfo.order_status!='6' && dataInfo.order_status!='7'">{{$t('打赏')}}</button>
          <button class='orderDetail_fd1_5_c1_ijjj' @tap.stop="openPopupFunc(1)"
            v-if=" dataInfo.order_status=='1' || dataInfo.order_status=='2'">{{$t('取消订单')}}</button>
          <button class='orderDetail_fd1_5_c0_ijjj' @tap.stop="openPopupFunc(2)"
            v-if=" dataInfo.order_status=='3'">{{$t('确认完成')}}</button>
          <button class='orderDetail_fd1_5_c0_ijjj' @tap.stop="openPopupFunc(5)"
            v-if=" dataInfo.is_pingjia!='1' && dataInfo.order_status=='4'">{{$t('去评价')}}</button>
          <button class='orderDetail_fd1_5_c1_ijjj' v-if=" dataInfo.is_pingjia=='1'">{{$t('已评价')}}</button>
          <button class='orderDetail_fd1_5_c1_ijjj' @tap.stop="openPopupFunc(3)"
            v-if=" dataInfo.order_status=='6' || dataInfo.order_status=='7'">{{$t('删除订单')}}</button>
        </view>
      </view>

      <!---flex布局flex布局结束-->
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
      <benben-popup v-model="popupShow1750057923581" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderDetail_flex_3_ijjj">
          <text class='orderDetail_fd3_0_ijjj'>{{$t('提示')}}</text>
          <text class='orderDetail_fd3_1_ijjj'>{{$t('确定要删除此订单？')}}</text>
          <view class='flex flex-wrap align-center orderDetail_fd3_2_ijjj'>
            <button class='orderDetail_fd3_2_c0_ijjj' @tap.stop="popupShow1750057923581=false">{{$t('取消')}}</button>
            <button class='orderDetail_fd3_2_c1_ijjj' @tap.stop="getbs85377d38fc6fFunc()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750058381633" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderDetail_flex_4_ijjj">
          <text class='orderDetail_fd3_0_ijjj'>{{$t('提示')}}</text>
          <text class='orderDetail_fd4_0_ijjj'>{{$t('确认订单已经完成？')}}</text>
          <view class='flex flex-wrap align-center orderDetail_fd4_1_ijjj'>
            <button class='orderDetail_fd4_1_c0_ijjj' @tap.stop="popupShow1750058381633=false">{{$t('取消')}}</button>
            <button class='orderDetail_fd4_1_c1_ijjj' @tap.stop="getym8343d6891cd7Func()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750057646458" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center orderDetail_flex_5_ijjj">
          <text class='orderDetail_fd5_0_ijjj'>{{$t('取消订单')}}</text>
          <text class='orderDetail_fd5_1_ijjj'>{{$t('订单取消后，鲜花原路退回，确定取消订单吗？')}}</text>
          <view class='flex flex-wrap align-center orderDetail_fd5_2_ijjj'>
            <button class='orderDetail_fd5_2_c0_ijjj' @tap.stop="popupShow1750057646458=false">{{$t('再考虑一下')}}</button>
            <button class='orderDetail_fd5_2_c1_ijjj' @tap.stop="getga85376e686b27Func()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750058760527" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局5flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center justify-center benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd6_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd6_0_c0_ijjj'>
              <text class='orderDetail_fd6_0_c0_c0_ijjj'>{{$t('温馨提示')}}</text>
            </view>

            <scroll-view class='orderDetail_fd6_0_c1_ijjj' :scroll-x='false' :scroll-y='true' :show-scrollbar='false'
              :enhanced="true">
              <view class='flex align-start benben-scroll flex'>
                <jyf-parser class='orderDetail_fd6_0_c1_c0_ijjj' :html="body | richTextFormat">
                </jyf-parser>
              </view>
            </scroll-view>

          </view>
          <image class='orderDetail_fd6_1_ijjj' mode="aspectFit" :src='STATIC_URL+"45.png"'
            @tap.stop="popupShow1750058760527=false"></image>
        </view>

        <!---flex布局5flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750058399686" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局6flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-center orderDetail_fd7_0_ijjj'>
            <image class='orderDetail_fd7_0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"282.png"'></image>
            <text class='flex-sub orderDetail_fd7_0_c1_ijjj'>{{$t('提交成功！')}}</text>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd7_0_c2_ijjj'
              @tap.stop="popupShow1750058399686=false">
              <text class='orderDetail_fd7_0_c2_c0_ijjj'>{{$t('知道了')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局6flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1750059249432" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局7flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd8_0_c0_ijjj'>
              <text class='orderDetail_fd8_0_c0_c0_ijjj'>{{$t('评价')}}</text>
              <image class='orderDetail_fd8_0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"116.png"'
                @tap.stop="popupShow1750059249432=false"></image>
            </view>
            <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_ijjj'>
              <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_c0_ijjj'>
                <text class='orderDetail_fd8_0_c1_c0_c0_ijjj'>{{$t('服务满意度')}}</text>
                <benben-select-diy ref="showSelectPopup1750058896288" class-text='flex align-center'
                  :items.sync="manyiList" v-model="manyi_id" default-type="aid" default-label="tag_name"
                  :allow-cancel='false' type="radio" :disabled='false'>
                  <benben-select-item v-for='(item,key0) in manyiList' :hand-value='item.aid' :key='key0'>
                    <template #selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c0_ijjj'>
                        <text>{{item.tag_name}}</text>
                      </view>
                    </template><template #no-selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c1_ijjj'>
                        <text>{{item.tag_name}}</text>
                      </view>
                    </template></benben-select-item></benben-select-diy>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_c0_ijjj'>
                <text class='orderDetail_fd8_0_c1_c0_c0_ijjj'>{{$t('技术水平')}}</text>
                <benben-select-diy ref="showSelectPopup1750059254679" class-text='flex align-center'
                  :items.sync="jishuList" v-model="jishu_id" default-type="aid" default-label="tag_name"
                  :allow-cancel='true' type="checkbox" :disabled='false' :max-select="-1">
                  <benben-select-item v-for='(item,key0) in jishuList' :hand-value='item.aid' :key='key0'>
                    <template #selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c0_ijjj'>
                        <text>{{item.tag_name}}</text>
                      </view>
                    </template><template #no-selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c1_ijjj'>
                        <text>{{item.tag_name}}</text>
                      </view>
                    </template></benben-select-item></benben-select-diy>
              </view>
              <view class='flex flex-direction flex-wrap align-stretch orderDetail_fd8_0_c1_c0_ijjj'>
                <text class='orderDetail_fd8_0_c1_c0_c0_ijjj'>{{$t('其他评语')}}</text>
                <benben-select-diy ref="showSelectPopup1750059439642" class-text='flex align-center'
                  :items.sync="qitaList" v-model="qita_id" default-type="aid" default-label="tag_name"
                  :allow-cancel='true' type="checkbox" :disabled='false' :max-select="-1">
                  <benben-select-item v-for='(item,key0) in qitaList' :hand-value='item.aid' :key='key0'>
                    <template #selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c0_ijjj'>
                        <text>{{item.tag_name}}</text>
                      </view>
                    </template><template #no-selected>
                      <view class='flex align-center justify-center flex orderDetail_fd8_0_c1_c0_c1_c1_ijjj'>
                        <text>{{item.tag_name}}</text>
                      </view>
                    </template></benben-select-item></benben-select-diy>
              </view>
            </view>
            <view class='flex flex-wrap align-center justify-center orderDetail_fd8_0_c2_ijjj'
              @tap.stop="getbl83417d6d5354Func()">
              <text class='orderDetail_fd8_0_c2_c0_ijjj'>{{$t('提交评价')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局7flex布局结束-->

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
  </page-body>
</template>
<script>
  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},


    data() {
      return {
        popupShow1750209214689: false,
        popupShow1750208772931: false,
        "popupShow1750059249432": false,
        "popupShow1750058399686": false,
        "popupShow1750058760527": false,
        "popupShow1750057646458": false,
        "popupShow1750058381633": false,
        "popupShow1750057923581": false,
        "popupShow1750305526950": false,
        "body": "富文本",
        "manyiList": [],
        "manyi_id": "",
        /** is_pingjia【是否评价过 1 评价过 0 没评价过】
         *   user_id【会员列表ID】
         *   freeproductlist_id【商品列表ID】
         *   address_lng【经度】
         *   address_lat【纬度】
         *   address_address【详细地址】
         *   address_district【区】
         *   address_city【市】
         *   address_province【省】
         *   freeservicetime_id【服务时间ID】
         *   freeexpertlist_id【达人列表ID】
         *   freeserviceitems_id【服务项目ID】
         *   member_id【企业id】
         *   is_del【是否删除】
         *   sort【排序】
         *   status【状态】
         *   create_time【创建时间】
         *   update_time【更新时间】
         *   refund_money【退款金额】
         *   cancel_time【取消时间】
         *   pay_type【支付方式】
         *   cancel_remark【取消备注】
         *   order_status【订单状态】
         *   remark【备注】
         *   distance【距离】
         *   address【服务地址】
         *   lu_price【路费】
         *   order_money【总金额】
         *   accept_time【接单时间】
         *   arrive_time【到达时间】
         *   go_time【出发时间】
         *   refuse_accept_reason【技师拒绝原因】
         *   service_over【服务结束时间】
         *   service_start【服务开始时间】
         *   service_unit_price【服务单价】
         *   freeserviceitems_service_name【服务项目】
         *   freeproductlist_goods_name【商品名称】
         *   create_id【创建人】
         *   freeservicetime_time_area【时间段】
         *   date【日期】
         *   freeexpertlist_avatar【达人头像】
         *   order_sn【订单编号】
         *   freeexpertlist_identification【达人标识】
         *   user_nickname【昵称】
         *   aid【ID】 **/
        "dataInfo": {
          "aid": "",
          "user_nickname": "",
          "freeexpertlist_identification": "",
          "order_sn": "",
          "freeexpertlist_avatar": "",
          "date": "",
          "freeservicetime_time_area": "",
          "create_id": "",
          "freeproductlist_goods_name": "",
          "freeserviceitems_service_name": "",
          "service_unit_price": "",
          "service_start": "",
          "service_over": "",
          "refuse_accept_reason": "",
          "go_time": "",
          "arrive_time": "",
          "accept_time": "",
          "order_money": "",
          "lu_price": "",
          "address": "",
          "distance": "",
          "remark": "",
          "order_status": "",
          "cancel_remark": "",
          "pay_type": "",
          "cancel_time": "",
          "refund_money": "",
          "update_time": "",
          "create_time": "",
          "status": "",
          "sort": "",
          "is_del": "",
          "member_id": "",
          "freeserviceitems_id": "",
          "freeexpertlist_id": "",
          "freeservicetime_id": "",
          "address_province": "",
          "address_city": "",
          "address_district": "",
          "address_address": "",
          "address_lat": "",
          "address_lng": "",
          "freeproductlist_id": "",
          "user_id": "",
          "is_pingjia": 0
        },
        /** user_money【余额】 **/ "user_money": "",
        /** price【打赏金额】 **/ "price": "",
        /** daren_id【达人id】 **/ "daren_id": "",
        "jishuList": [],
        "jishu_id": "",
        "qitaList": [],
        "qita_id": "",
        "time": "600",
        "order_sn": "DDBH250619104844752828",
        dashang_order_sn: '',
        falg: '',
        pay_password: '',
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        order_sn
      } = options
      if (order_sn !== undefined) this.order_sn = order_sn
      this.getup8340eeb0e24dFunc()
      this.getxg36d04052bb00Func()
      // this.getgp853832cb7e44Func()
      // this.getnm8538368f39d5Func()
      // this.getqs85383a258221Func()
      this.getmk41568f1b6f87Func()
    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {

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
      async createdSession() {
      	let realList = this.$store.state.sessionUserList.filter(i => {
      		return i.to == this.dataInfo.expert_info.chat_uid
      	})
      	console.log(realList)
      	if (realList.length > 0) {
      		// 进入聊天页面
      		let name = realList[0].remark !== '' ? realList[0].remark : realList[0].userInfo.nickname;
      		let id = realList[0].session_id;
      		let to = realList[0].to;
      		let isTop = realList[0].isTop || 0;
      		uni.navigateTo({
      			url: `/pages/addressBook/components/chatReal/index?type=one&name=${this.dataInfo.expert_info.nickname}&id=${id}&to=${to}&isTop=${isTop}&uid=${this.dataInfo.expert_info.user_id}&lid=${this.lid}&mobile=${this.dataInfo.expert_info.mobile}&status=${this.dataInfo.order_status}&daren_id=${this.dataInfo.expert_info.aid}`
      		});
      	} else {
      		let {
      			api_token,
      			uid
      		} = this.$store.state.WSURL;
      		let data = {
      			from: uid,
      			session_id: `C2C-${this.dataInfo.expert_info.chat_uid}`,
      			api_token
      		};
      		let res = await this.$api.post(global.apiUrls.createdSession, data);
      		console.log(res);
      		if (res.data.code === '1') {
      			uni.setStorageSync('get_zhuan_info', res.data.data);
      			let objCom = {
      				id: res.data.data.session_id,
      				obj: res.data.data
      			};
      			this.$store.commit('ADD_USER_SESSION_LIST', objCom);
      			// 进入聊天页面
      			let name = res.data.data.remark !== '' ? res.data.data.remark : res.data.data.userInfo
      				.nickname;
      			let id = res.data.data.session_id;
      			let to = res.data.data.to;
      			let isTop = res.data.data.isTop;
      			uni.navigateTo({
      				url: `/pages/addressBook/components/chatReal/index?type=one&name=${this.dataInfo.expert_info.nickname}&id=${id}&to=${to}&isTop=${isTop}&uid=${this.dataInfo.expert_info.user_id}&lid=${this.lid}&mobile=${this.dataInfo.expert_info.mobile}&status=${this.dataInfo.order_status}&daren_id=${this.dataInfo.expert_info.aid}`
      			});
      		}
      	}
      },
      // 导航
      navigation() {
        // console.log('zoulem');
        uni.getLocation({
          type: 'gcj02', //返回可以用于uni.openLocation的经纬度
          success: (res) => {
            const latitude = this.dataInfo.address_lat;
            const longitude = this.dataInfo.address_lng;
            uni.openLocation({
              latitude: parseFloat(latitude),
              longitude: parseFloat(longitude),
              name: this.dataInfo.address,
              address: this.dataInfo.address_address,
              success: function() {
                console.log('success');
              }
            });
          }
        });
      },
      call(){
        uni.makePhoneCall({
          phoneNumber: this.dataInfo.expert_info.mobile
        })
      },
      //查询服务订单详情
      async getup8340eeb0e24dFunc() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post68340eeb0e24d, {
          order_sn: this.order_sn
        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataInfo = infodataInfo.data

      },
      //打开弹窗
      openPopupFunc(type) {
        if (type == '1') {
          this.popupShow1750057646458 = true;
        } else if (type == '2') {
          this.popupShow1750058381633 = true;
        } else if (type == '3') {
          this.popupShow1750057923581 = true;
        } else if (type == '4') {
          this.popupShow1750305526950 = true;
        } else {
          // this.popupShow1750059249432 = true;
          uni.navigateTo({
            url: '/pages/grzx/assessRating/assessRating?aid='+this.dataInfo.aid+'&daren_id='+this.dataInfo.expert_info.aid
          })
        }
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
      //取消订单
      async getga85376e686b27Func() {
        //请求方法
        //数据验证


        let data685376e686b27 = await this.$api.dbPost(global.apiUrls.post685376e686b27, {
          order_sn: this.order_sn
        });
        if (!data685376e686b27) return
        if (data685376e686b27.data.code != 1) {
          this.$message.info(data685376e686b27.data.msg);
          return
        }
        let info685376e686b27 = data685376e686b27.data;


        this.popupShow1750057646458 = false;
        uni.showToast({
          title: this.$t('取消成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.getup8340eeb0e24dFunc()
        }, 500)
      },
      //服务订单--确认完成
      async getym8343d6891cd7Func() {
        //请求方法
        //数据验证


        let data68343d6891cd7 = await this.$api.dbPost(global.apiUrls.post68343d6891cd7, {
          order_sn: this.order_sn
        });
        if (!data68343d6891cd7) return
        if (data68343d6891cd7.data.code != 1) {
          this.$message.info(data68343d6891cd7.data.msg);
          return
        }
        let info68343d6891cd7 = data68343d6891cd7.data;


        this.popupShow1750058381633 = false;
        // this.popupShow1750058760527 = true;
        setTimeout(() => {
          this.getup8340eeb0e24dFunc()
        }, 500)
      },
      //删除订单
      async getbs85377d38fc6fFunc() {
        //请求方法
        //数据验证


        let data685377d38fc6f = await this.$api.dbPost(global.apiUrls.post685377d38fc6f, {
          order_sn: this.order_sn,
          is_expert: '0'
        });
        if (!data685377d38fc6f) return
        if (data685377d38fc6f.data.code != 1) {
          this.$message.info(data685377d38fc6f.data.msg);
          return
        }
        let info685377d38fc6f = data685377d38fc6f.data;


        this.popupShow1750057923581 = false;
        uni.showToast({
          title: this.$t('删除成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.$urouter.navigateBack(1);
        }, 500)
      },
      //操作打赏列表
      async getls85375055b84aFunc() {
        if (!validate(this.price, 'require')) {
          this.$message.info(this.$t('请输入打赏金额'));
          return false;
        }
        this.daren_id = this.dataInfo.expert_info.aid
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
      //查询满意度
      async getgp853832cb7e44Func() {
        //请求方法
        //数据验证


        let datamanyiList = await this.$api.get(global.apiUrls.post6853832cb7e44, {

        });

        if (datamanyiList.data.code != 1) {
          this.$message.info(datamanyiList.data.msg);
          return
        }
        let infomanyiList = datamanyiList.data;
        this.manyiList = infomanyiList.data

      },
      //查询技术水平
      async getnm8538368f39d5Func() {
        //请求方法
        //数据验证


        let datajishuList = await this.$api.get(global.apiUrls.post68538368f39d5, {

        });

        if (datajishuList.data.code != 1) {
          this.$message.info(datajishuList.data.msg);
          return
        }
        let infojishuList = datajishuList.data;
        this.jishuList = infojishuList.data

      },
      //查询其他评语
      async getqs85383a258221Func() {
        //请求方法
        //数据验证


        let dataqitaList = await this.$api.dbGet(global.apiUrls.post685383a258221, {

        });
        if (!dataqitaList) return
        if (dataqitaList.data.code != 1) {
          this.$message.info(dataqitaList.data.msg);
          return
        }
        let infoqitaList = dataqitaList.data;
        this.qitaList = infoqitaList.data

      },
      //发布订单评价
      async getbl83417d6d5354Func() {
        if (!validate(this.manyi_id, 'require')) {
          this.$message.info(this.$t('请选择满意度'));
          return false;
        }
        this.daren_id = this.dataInfo.expert_info.aid
        //请求方法
        //数据验证


        let data683417d6d5354 = await this.$api.post(global.apiUrls.post683417d6d5354, {
          freeserviceorderlist_id: this.dataInfo.aid,
          freeexpertlist_id: this.daren_id,
          freesatisfactionlevel_id: this.manyi_id,
          freetechnicallevel_id: this.jishu_id,
          freeothercomments_id: this.qita_id
        });

        if (data683417d6d5354.data.code != 1) {
          this.$message.info(data683417d6d5354.data.msg);
          return
        }
        let info683417d6d5354 = data683417d6d5354.data;


        this.popupShow1750059249432 = false;
        this.popupShow1750058399686 = true;
        this.getup8340eeb0e24dFunc()
      },
      //系统文章--获取系统单页内容
      async getmk41568f1b6f87Func() {
        //请求方法
        //数据验证


        let databody = await this.$api.get(global.apiUrls.post641568f1b6f87, {
          column_id: '29'
        });

        if (databody.data.code != 1) {
          this.$message.info(databody.data.msg);
          return
        }
        let infobody = databody.data;
        this.body = infobody.data.content

      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: url(image-path('362.png')) no-repeat;
    background-size: 100% auto;

    .orderDetail_fd8_0_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      width: 100%;
      border-radius: 24rpx 24rpx 0rpx 0rpx;

      .orderDetail_fd8_0_c0_ijjj {
        padding: 26rpx 0rpx 26rpx 0rpx;
        border-bottom: 1px solid #eee;
        position: relative;

        .orderDetail_fd8_0_c0_c0_ijjj {
          color: #212121;
          font-size: 32rpx;
          font-weight: 500;
        }

        .orderDetail_fd8_0_c0_c1_ijjj {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
          position: absolute;
          right: 30rpx;
          top: 30rpx;
        }
      }

      .orderDetail_fd8_0_c1_ijjj {
        padding: 32rpx 30rpx 32rpx 30rpx;
      }

      .orderDetail_fd8_0_c2_ijjj {
        background: #8262F6;
        height: 96rpx;
        width: 100%;

        .orderDetail_fd8_0_c2_c0_ijjj {
          color: #FFFFFF;
          font-size: 36rpx;
          font-weight: 500;
        }
      }
    }

    .orderDetail_fd8_0_c1_c0_ijjj {
      margin: 0rpx 0rpx 54rpx 0rpx;
    }

    .orderDetail_fd8_0_c1_c0_c0_ijjj {
      color: #333333;
      font-size: 32rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 18rpx 0rpx;
    }

    .orderDetail_fd8_0_c1_c0_c1_c0_ijjj {
      background: #8262F6;
      width: 122rpx;
      height: 47rpx;
      color: #FFFFFF;
      font-size: 22rpx;
      font-weight: 500;
      border-radius: 8rpx;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .orderDetail_fd8_0_c1_c0_c1_c1_ijjj {
      background: #F5F5F5;
      width: 122rpx;
      height: 47rpx;
      border-radius: 8rpx;
      color: #777777;
      font-size: 22rpx;
      font-weight: 400;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .orderDetail_fd7_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      height: 499rpx;
      border-radius: 24rpx;

      .orderDetail_fd7_0_c0_ijjj {
        width: 250rpx;
        height: 180rpx;
        border-radius: 0rpx;
        margin: 69rpx 0rpx 42rpx 0rpx;
      }

      .orderDetail_fd7_0_c1_ijjj {
        color: #333333;
        font-size: 32rpx;
        font-weight: 500;
      }

      .orderDetail_fd7_0_c2_ijjj {
        width: 100%;
        padding: 24rpx 0rpx 24rpx 0rpx;
        border-top: 1px solid #eee;

        .orderDetail_fd7_0_c2_c0_ijjj {
          color: #8262F6;
          font-size: 32rpx;
          font-weight: 500;
        }
      }
    }

    .orderDetail_fd6_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      height: 472rpx;
      border-radius: 24rpx;
      padding: 28rpx 32rpx 45rpx 32rpx;
      margin: 0rpx 0rpx 48rpx 0rpx;

      .orderDetail_fd6_0_c0_ijjj {
        margin: 0rpx 0rpx 16rpx 0rpx;

        .orderDetail_fd6_0_c0_c0_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 500;
        }
      }

      .orderDetail_fd6_0_c1_ijjj {
        touch-action: none;
        width: 100%;
        height: 300rpx;
      }
    }

    .orderDetail_fd6_1_ijjj {
      width: 56rpx;
      height: 56rpx;
      border-radius: 0rpx;
    }

    .orderDetail_flex_5_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderDetail_fd5_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 500;
        margin: 45rpx 0rpx 30rpx 0rpx;
      }

      .orderDetail_fd5_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #777777;
        margin: 0rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderDetail_fd5_2_ijjj {
        margin: 51rpx 0rpx 0rpx 0rpx;

        .orderDetail_fd5_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(153, 153, 153, 1);
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .orderDetail_fd5_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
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

    .orderDetail_flex_4_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderDetail_fd4_0_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #333333;
        margin: 32rpx 0rpx 32rpx 0rpx;
        text-align: center;
      }

      .orderDetail_fd4_1_ijjj {
        // margin: 77rpx 0rpx 0rpx 0rpx;

        .orderDetail_fd4_1_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .orderDetail_fd4_1_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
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

    .orderDetail_flex_3_ijjj {
      background: #fff;
      width: 540rpx;
      border-radius: 24rpx;

      .orderDetail_fd3_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 500;
        margin: 45rpx 0rpx 0rpx 0rpx;
      }

      .orderDetail_fd3_1_ijjj {
        line-height: 52rpx;
        font-size: 32rpx;
        font-weight: 400;
        color: #777777;
        margin: 32rpx 32rpx 0rpx 32rpx;
        text-align: center;
      }

      .orderDetail_fd3_2_ijjj {
        margin: 51rpx 0rpx 0rpx 0rpx;

        .orderDetail_fd3_2_c0_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 0rpx 24rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(153, 153, 153, 1);
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 270rpx;
        }

        .orderDetail_fd3_2_c1_ijjj {
          line-height: 94rpx;
          border-radius: 0rpx 0rpx 24rpx 0rpx;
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
    .orderDetail_fd3_0_ijjj {
      color: #212121;
      font-size: 36rpx;
      font-weight: 500;
      margin: 45rpx 0rpx 0rpx 0rpx;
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

    .orderDetail_flex_1_ijjj {
      padding: 0rpx 24rpx 0rpx 24rpx;

      .orderDetail_fd1_0_ijjj {
        margin: 19rpx 0rpx 30rpx 0rpx;

        .orderDetail_fd1_0_c1_ijjj {
          margin: 8rpx 0rpx 0rpx 0rpx;

          .orderDetail_fd1_0_c1_c0_ijjj {
            background: transparent;
          }
        }
      }

      .orderDetail_fd1_1_ijjj {
        border-radius: 24rpx;
        background: #FFFFFF;
        background-size: 100% auto;
        box-shadow: 0rpx 0rpx 24rpx 1rpx rgba(0, 0, 0, 0.03);
        padding: 25rpx 20rpx 25rpx 20rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;

        .orderDetail_fd1_1_c0_ijjj {
          width: 100rpx;
          height: 100rpx;
          border-radius: 16rpx;
          margin: 0rpx 24rpx 0rpx 0rpx;
        }

        .orderDetail_fd1_1_c1_c0_ijjj {
          margin: 0rpx 0rpx 12rpx 0rpx;

          .orderDetail_fd1_1_c1_c0_c0_ijjj {
            color: #212121;
            font-size: 32rpx;
            font-weight: 700;
          }

          .orderDetail_fd1_1_c1_c0_c1_c0_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(248, 103, 157, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 0rpx 0rpx 16rpx;

            .orderDetail_fd1_1_c1_c0_c1_c0_c1_ijjj {
              color: #F8679D;
              font-size: 20rpx;
              font-weight: 400;
            }
          }

          .orderDetail_fd1_1_c1_c0_c1_c1_ijjj {
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            background: rgba(28, 138, 250, 0.12);
            padding: 3rpx 9rpx 3rpx 9rpx;
            margin: 0rpx 0rpx 0rpx 16rpx;

            .orderDetail_fd1_1_c1_c0_c1_c1_c1_ijjj {
              color: #1C8AFA;
              font-size: 20rpx;
              font-weight: 400;
            }
          }
        }

        .orderDetail_fd1_1_c1_c1_c0_c0_ijjj {
          width: 24rpx;
          height: 26rpx;
          border-radius: 0rpx;
          margin: 0rpx 10rpx 0rpx 0rpx;
        }

        .orderDetail_fd1_1_c1_c1_c0_c1_ijjj {
          color: #1B8BFA;
          font-size: 24rpx;
          font-weight: 500;
        }

        .orderDetail_fd1_1_c2_ijjj {
          width: 72rpx;
          height: 72rpx;
          border-radius: 0rpx;
        }

        .orderDetail_fd1_1_c3_ijjj {
          width: 72rpx;
          height: 72rpx;
          border-radius: 0rpx;
          margin: 0rpx 0rpx 0rpx 32rpx;
        }
      }

      .orderDetail_fd1_2_ijjj {
        border-radius: 24rpx;
        background: #FFFFFF;
        background-size: 100% auto;
        padding: 32rpx 32rpx 12rpx 32rpx;
        margin: 0rpx 0rpx 24rpx 0rpx;
      }

      .orderDetail_fd1_3_ijjj {
        border-radius: 24rpx;
        background: #FFFFFF;
        background-size: 100% auto;
        padding: 30rpx 32rpx 0rpx 32rpx;

        .orderDetail_fd1_3_c0_ijjj {
          padding: 0rpx 0rpx 24rpx 0rpx;
        }

        .orderDetail_fd1_3_c1_ijjj {
          padding: 0rpx 0rpx 24rpx 0rpx;
          border-bottom: 1px solid #eee;
        }

        .orderDetail_fd1_3_c2_ijjj {
          padding: 24rpx 0rpx 24rpx 0rpx;

          .orderDetail_fd1_3_c2_c0_ijjj {
            color: #333333;
            font-size: 24rpx;
            font-weight: 400;
          }

          .orderDetail_fd1_3_c2_c1_ijjj {
            color: #FE6718;
            font-size: 36rpx;
            font-weight: 700;
          }

          .orderDetail_fd1_3_c2_c2_ijjj {
            width: 28rpx;
            height: 28rpx;
            border-radius: 0rpx;
          }
        }
      }

      .orderDetail_fd1_4_ijjj {
        width: 100%;
        height: 200rpx;
      }

      .orderDetail_fd1_5_ijjj {
        width: 100%;
        height: 100rpx;
        background: #FFFFFF;
        background-size: 100% auto;
        position: fixed;
        left: 0rpx;
        bottom: calc(0rpx + var(--benben-window-bottom, 0px));
        padding: 0rpx 24rpx 0rpx 24rpx;
      }
    }

    .orderDetail_fd1_0_c0_ijjj {
      color: #FFFFFF;
      font-size: 32rpx;
      font-weight: 500;
    }

    .orderDetail_fd1_0_c1_c0_c2_ijjj {
      color: #FFFFFF;
      font-size: 24rpx;
      font-weight: 400;
    }

    .orderDetail_fd1_1_c1_c0_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .orderDetail_fd1_2_c0_ijjj {
      margin: 0rpx 0rpx 20rpx 0rpx;
    }

    .orderDetail_fd1_2_c0_c0_ijjj {
      color: #999999;
      font-size: 28rpx;
      font-weight: 500;
      width: 170rpx;
    }

    .orderDetail_fd1_2_c0_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
    }

    .orderDetail_fd1_2_c1_c2_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 0rpx 10rpx;
    }

    .orderDetail_fd1_2_c3_c2_ijjj {
      width: 36rpx;
      height: 36rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 0rpx 30rpx;
    }

    .orderDetail_fd1_3_c0_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 700;
    }

    .orderDetail_fd1_5_c0_ijjj {
      border-radius: 50rpx;
      width: 170rpx;
      line-height: 60rpx;
      font-size: 24rpx;
      background: #1B8BFA;
      color: #FFFFFF;
      height: 60rpx;
      font-weight: 400;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .orderDetail_fd1_5_c1_ijjj {
      border-radius: 50rpx;
      width: 170rpx;
      line-height: 60rpx;
      font-size: 24rpx;
      background: #F6F6F6;
      color: rgba(51, 51, 51, 1);
      height: 60rpx;
      font-weight: 400;
      margin: 0rpx 0rpx 0rpx 24rpx;
    }

    .orderDetail_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: url(image-path('362.png')) no-repeat;
      background-size: 100% auto !important;

      .orderDetail_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .orderDetail_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: rgba(255, 255, 255, 1);
          line-height: 50rpx;
        }
      }
    }

    .orderDetail_fd0_0_c0_ijjj {
      width: 120rpx;

      .orderDetail_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: rgba(255, 255, 255, 1);
      }
    }
  }

  ::v-deep .orderDetail_fd6_0_c1_c0_ijjj {
    width: 100%;
    color: #999999;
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
  ::v-deep .release_fd1_1_hief {
    margin: 32rpx 0rpx 0rpx 0rpx;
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
