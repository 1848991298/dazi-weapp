<template>
  <page-body>
    <view class="page">
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-wrap align-center userHomepage_fd0_0_ijjj' v-if="album.length>0">
          <view style="position: relative">
            <swiper ref="benbenSwiperfd0_0_c0" @change="bannerIndexfd0_0_c0 = $event.detail.current"
              class='flex position-relative userHomepage_fd0_0_c0_ijjj' previous-margin="0rpx" next-margin="0rpx"
              :display-multiple-items="1" :interval="5000" :duration="500" :autoplay='true' :circular='true'>

              <template v-for='(item,key0) in album'>
                <swiper-item class='flex  userHomepage_fd0_0_c0_ijjj' :key='key0'>
                  <image class='userHomepage_fd0_0_c0_c1_c0_ijjj' mode="aspectFill" :src='item'
                    @tap.stop="multiImagePreview(item,album,'')"></image>
                </swiper-item>
              </template>

            </swiper>
            <view style="position: absolute"
              class="flex dot flex align-center justify-center userHomepage_swiperDotfd0_0_c0_ijjj">
              <view class='flex flex align-center justify-center userHomepage_numberfd0_0_c0_c0_ijjj'>
                <text>{{bannerIndexfd0_0_c0+1}}</text>
                <text>/</text>
                <text>{{(album.length)}}</text>
              </view>

            </view>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd0_1_ijjj'
          :style="{marginTop: album.length>0?'-24rpx':((88+StatusBarRpx)+'rpx')}">
          <view class='flex flex-wrap align-start justify-between userHomepage_fd0_1_c0_ijjj'>
            <image class='userHomepage_fd0_1_c0_c0_ijjj' mode="aspectFill" :src='dataInfo.avatar'></image>
            <view class='flex flex-wrap align-center'>
              <image class='userHomepage_fd0_1_c0_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"342.png"'
                @tap.stop="popupShow1749178725636=true"></image>
              <view class='flex flex-wrap align-center justify-center userHomepage_fd0_1_c0_c1_c1_ijjj' @tap.stop="getCollect">
                <image class='userHomepage_fd0_1_c0_c1_c1_c0_ijjj' mode="aspectFill"
                  :src='dataInfo.is_favorite==1?STATIC_URL+"357.png":STATIC_URL+"351.png"'>
                </image>
                <!-- <image class='userHomepage_fd0_1_c0_c1_c1_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"357.png"'>
                </image> -->
                <text class='userHomepage_fd0_1_c0_c1_c1_c2_ijjj'>{{$t('收藏')}}</text>
              </view>
            </view>
          </view>
          <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd0_1_c1_ijjj'>
            <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd0_1_c1_c0_ijjj'>
              <view class='flex flex-direction flex-wrap align-stretch flex-sub'>
                <view class='flex flex-wrap align-center'>
                  <text class='userHomepage_fd0_1_c1_c0_c0_c0_c0_ijjj'>{{dataInfo.nickname}}</text>
                  <view class='flex flex-wrap align-center'>
                    <view class='flex flex-wrap align-center justify-center userHomepage_fd0_1_c1_c0_c0_c0_c1_c0_ijjj'
                      v-if=" dataInfo.sex=='2'">
                      <image class='userHomepage_fd0_1_c1_c0_c0_c0_c1_c0_c0_ijjj' mode="aspectFill"
                        :src='STATIC_URL+"339.png"'></image>
                      <text class='userHomepage_fd0_1_c1_c0_c0_c0_c1_c0_c1_ijjj'>{{dataInfo.age}}</text>
                    </view>
                    <view class='flex flex-wrap align-center justify-center userHomepage_fd0_1_c1_c0_c0_c0_c1_c1_ijjj'
                      v-if=" dataInfo.sex!='2'">
                      <image class='userHomepage_fd0_1_c1_c0_c0_c0_c1_c0_c0_ijjj' mode="aspectFill"
                        :src='STATIC_URL+"340.png"'></image>
                      <text class='userHomepage_fd0_1_c1_c0_c0_c0_c1_c1_c1_ijjj'>{{dataInfo.age}}</text>
                    </view>
                  </view>
                </view>
                <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_c0_c1_ijjj'>
                  <text>ID：</text>
                  <text>{{dataInfo.identification}}</text>
                  <image class='userHomepage_fd0_1_c1_c0_c0_c1_c2_ijjj' mode="aspectFit" :src='STATIC_URL+"343.png"'
                    @tap.stop="copyText(dataInfo.identification)"></image>
                  <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_c0_c1_c3_ijjj'>
                    <image class='userHomepage_fd0_1_c1_c0_c0_c1_c3_c0_ijjj' mode="aspectFill"
                      :src='STATIC_URL+"335.png"'></image>
                    <text class='userHomepage_fd0_1_c1_c0_c0_c1_c3_c1_ijjj'>{{dataInfo.good_order}}</text>
                    <text class='userHomepage_fd0_1_c1_c0_c0_c1_c3_c1_ijjj'>｜</text>
                    <text class='userHomepage_fd0_1_c1_c0_c0_c1_c3_c1_ijjj'>{{dataInfo.distance}}</text>
                  </view>
                  <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_c0_c1_c4_ijjj'>
                    <text>{{$t('粉丝')}}</text>
                    <text>{{dataInfo.fans}}</text>
                  </view>
                </view>
                <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_c0_c2_ijjj'>
                  <view class='flex flex-wrap align-center'>
                    <text class='userHomepage_fd0_1_c1_c0_c0_c2_c0_c0_ijjj'>{{$t('身高')}}</text>
                    <text>{{dataInfo.height}}</text>
                  </view>
                  <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_c0_c2_c1_ijjj'>
                    <text>｜</text>
                  </view>
                  <view class='flex flex-wrap align-center'>
                    <text class='userHomepage_fd0_1_c1_c0_c0_c2_c0_c0_ijjj'>{{$t('体重')}}</text>
                    <text>{{dataInfo.weight}}</text>
                  </view>
                </view>
                <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_c0_c3_ijjj'>
                  <view class='flex flex-wrap align-center'>
                    <text>{{dataInfo.intro}}</text>
                  </view>
                </view>
              </view>
            </view>
          </view>
          <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd0_1_c2_ijjj'>
            <text class='userHomepage_fd0_1_c2_c0_ijjj'>{{$t('擅长领域')}}</text>
            <view class='flex flex-wrap align-center'>
              <view class='flex flex-wrap align-center userHomepage_fd0_1_c2_c1_c0_ijjj'
                v-for="(item,index) in dataInfo.freeinterestsandhobbies_tag_name" :key="index">
                <text>{{item.tag_name}}</text>
              </view>
            </view>
          </view>
          <view class='flex flex-direction flex-wrap align-stretch'>
            <view class='flex flex-wrap align-center justify-between userHomepage_fd0_1_c3_c0_ijjj'>
              <view class='flex flex-wrap align-center'>
                <image class='userHomepage_fd0_1_c3_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"344.png"'></image>
                <text class='userHomepage_fd0_1_c3_c0_c0_c1_ijjj'>{{$t('线上项目')}}</text>
                <text class='userHomepage_fd0_1_c3_c0_c0_c2_ijjj'>{{$t('共')}}</text>
                <text class='userHomepage_fd0_1_c3_c0_c0_c2_ijjj'>{{dataInfo.online_service && dataInfo.online_service.length}}</text>
                <text class='userHomepage_fd0_1_c3_c0_c0_c2_ijjj'>{{$t('个项目')}}</text>
              </view>
            </view>
            <template v-for='(item,key0) in dataInfo.online_service'>
              <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_ijjj' v-if=" key0<'3'" :key='key0'>
                <image class='userHomepage_fd0_1_c3_c1_c0_ijjj' mode="aspectFill" :src='item. service_thumb'></image>
                <view class='flex flex-wrap align-center justify-between flex-sub'>
                  <view class='flex flex-direction flex-wrap align-start'>
                    <text class='userHomepage_fd0_1_c3_c1_c1_c0_c0_ijjj'>{{item. service_name}}</text>
                    <view class='flex flex-wrap align-center'>
                      <text class='userHomepage_fd0_1_c3_c1_c1_c0_c1_c0_ijjj'>{{item. price}}</text>
                      <image class='userHomepage_fd0_1_c3_c1_c1_c0_c1_c1_ijjj' mode="aspectFit"
                        :src='STATIC_URL+"345.png"'></image>
                      <text class='userHomepage_fd0_1_c3_c1_c1_c0_c1_c2_ijjj'>{{$t('/小时')}}</text>
                    </view>
                  </view>
                  <view class='flex flex-wrap align-center justify-center userHomepage_fd0_1_c3_c1_c1_c1_ijjj'
                    @tap.stop="getOrderFunc(item.aid)">
                    <image class='userHomepage_fd0_1_c3_c1_c1_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"346.png"'>
                    </image>
                    <text class='userHomepage_fd0_1_c3_c1_c1_c1_c1_ijjj'>{{$t('找ta玩')}}</text>
                  </view>
                </view>
              </view>
            </template>

          </view>
          <view class='flex flex-direction flex-wrap align-stretch'>
            <view class='flex flex-wrap align-center justify-between userHomepage_fd0_1_c3_c0_ijjj'>
              <view class='flex flex-wrap align-center'>
                <image class='userHomepage_fd0_1_c3_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"347.png"'></image>
                <text class='userHomepage_fd0_1_c3_c0_c0_c1_ijjj'>{{$t('线下项目')}}</text>
                <text class='userHomepage_fd0_1_c3_c0_c0_c2_ijjj'>{{$t('共')}}</text>
                <text class='userHomepage_fd0_1_c3_c0_c0_c2_ijjj'>{{dataInfo.down_service && dataInfo.down_service.length}}</text>
                <text class='userHomepage_fd0_1_c3_c0_c0_c2_ijjj'>{{$t('个项目')}}</text>
              </view>
            </view>
            <template v-for='(item,key0) in dataInfo.down_service'>
              <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_ijjj' v-if=" key0<'3'" :key='key0'>
                <image class='userHomepage_fd0_1_c3_c1_c0_ijjj' mode="aspectFill" :src='item. service_thumb'></image>
                <view class='flex flex-wrap align-center justify-between flex-sub'>
                  <view class='flex flex-direction flex-wrap align-start'>
                    <text class='userHomepage_fd0_1_c3_c1_c1_c0_c0_ijjj'>{{item. service_name}}</text>
                    <view class='flex flex-wrap align-center'>
                      <text class='userHomepage_fd0_1_c3_c1_c1_c0_c1_c0_ijjj'>{{item. price}}</text>
                      <image class='userHomepage_fd0_1_c3_c1_c1_c0_c1_c1_ijjj' mode="aspectFit"
                        :src='STATIC_URL+"345.png"'></image>
                      <text class='userHomepage_fd0_1_c3_c1_c1_c0_c1_c2_ijjj'>{{$t('/小时')}}</text>
                    </view>
                  </view>
                  <view class='flex flex-wrap align-center justify-center userHomepage_fd0_1_c3_c1_c1_c1_ijjj'
                    @tap.stop="getOrderFunc(item.aid)">
                    <image class='userHomepage_fd0_1_c3_c1_c1_c1_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"346.png"'>
                    </image>
                    <text class='userHomepage_fd0_1_c3_c1_c1_c1_c1_ijjj'>{{$t('找ta玩')}}</text>
                  </view>
                </view>
              </view>
            </template>

          </view>
          <view class='flex flex-direction flex-wrap align-stretch'>
            <view class='flex flex-wrap align-center justify-between userHomepage_fd0_1_c3_c0_ijjj'>
              <view class='flex flex-wrap align-center'>
                <image class='userHomepage_fd0_1_c3_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"350.png"'></image>
                <text class='userHomepage_fd0_1_c5_c0_c0_c1_ijjj'>{{$t('TA的相册')}}</text>
              </view>
              <view class='flex flex-wrap align-center' @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/homePage/picture/picture?imgList=`+JSON.stringify(dataInfo.album)">
                <view class='flex flex-wrap align-center'>
                  <text class='userHomepage_fd0_1_c5_c0_c1_c0_c0_ijjj'>{{$t('查看更多')}}</text>
                </view>
                <image class='userHomepage_fd0_1_c5_c0_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"222.png"'></image>
              </view>
            </view>
            <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_ijjj'>
              <template v-for='(item,key0) in dataInfo.album'>
                <view class='flex flex-wrap align-center' v-if=" key0<'3'" :key='key0'>
                  <image class='userHomepage_fd0_1_c5_c1_c0_c0_ijjj' mode="aspectFill" :src='item'></image>
                </view>
              </template>

            </view>
          </view>
          <view class='flex flex-direction flex-wrap align-stretch'>
            <view class='flex flex-wrap align-center justify-between userHomepage_fd0_1_c3_c0_ijjj'>
              <view class='flex flex-wrap align-center'>
                <image class='userHomepage_fd0_1_c3_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"350.png"'></image>
                <text class='userHomepage_fd0_1_c5_c0_c0_c1_ijjj'>{{$t('TA的视频')}}</text>
              </view>
              <view class='flex flex-wrap align-center' @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/homePage/hisVideo/hisVideo?imgList=`+JSON.stringify(dataInfo.video_list)">
                <view class='flex flex-wrap align-center'>
                  <text class='userHomepage_fd0_1_c5_c0_c1_c0_c0_ijjj'>{{$t('查看更多')}}</text>
                </view>
                <image class='userHomepage_fd0_1_c5_c0_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"222.png"'></image>
              </view>
            </view>
            <view class='flex flex-wrap align-center userHomepage_fd0_1_c1_c0_ijjj'>
              <template v-for='(item,key0) in dataInfo.video_list'>
                <view class='flex flex-wrap align-center userHomepage_fd0_1_c6_c1_c0_ijjj' v-if=" key0<'3'" :key='key0'>
                  <image class='userHomepage_fd0_1_c6_c1_c0_c0_ijjj' mode="aspectFill" :src='item.thumb'></image>
                  <image class='userHomepage_fd0_1_c6_c1_c0_c1_ijjj' mode="aspectFill" :src='STATIC_URL+"352.png"' @tap.stop="goLookVideo(item)">
                  </image>
                </view>
              </template>

            </view>
          </view>
          <view class='flex flex-direction flex-wrap align-stretch'>
            <view class='flex flex-wrap align-center justify-between userHomepage_fd0_1_c3_c0_ijjj'>
              <view class='flex flex-wrap align-center'>
                <image class='userHomepage_fd0_1_c3_c0_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"349.png"'></image>
                <text class='userHomepage_fd0_1_c5_c0_c0_c1_ijjj'>{{$t('用户评价')}}</text>
                <text class='userHomepage_fd0_1_c7_c0_c0_c2_ijjj'>{{$t('共')}}</text>
                <text class='userHomepage_fd0_1_c7_c0_c0_c2_ijjj'>{{dataList && dataList.length}}</text>
                <text class='userHomepage_fd0_1_c7_c0_c0_c2_ijjj'>{{$t('条评论')}}</text>
              </view>
              <view class='flex flex-wrap align-center' @tap.stop="handleJumpDiy" data-type="navigateTo"
                :data-url="`/pages/homePage/allReviews/allReviews?aid=`+aid+'&pingfen='+dataInfo.good_order">
                <view class='flex flex-wrap align-center'>
                  <text class='userHomepage_fd0_1_c5_c0_c1_c0_c0_ijjj'>{{$t('查看评价')}}</text>
                </view>
                <image class='userHomepage_fd0_1_c5_c0_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"222.png"'></image>
              </view>
            </view>
            <view class='flex flex-wrap align-start userHomepage_fd0_1_c1_c0_ijjj' v-for="(item,index) in dataList" :key="index" >
              <image class='userHomepage_fd0_1_c7_c1_c0_ijjj' mode="aspectFill" :src='item.user_avatar'></image>
              <view class='flex flex-direction flex-wrap align-stretch flex-sub userHomepage_fd0_1_c7_c1_c1_ijjj'>
                <view class='flex flex-wrap align-center justify-between'>
                  <view class='flex flex-direction flex-wrap align-start'>
                    <text class='userHomepage_fd0_1_c7_c1_c1_c0_c0_c0_ijjj'>{{item.user_nickname}}</text>
                    <text class='userHomepage_fd0_1_c7_c1_c1_c0_c0_c1_ijjj'>{{item.create_time}}</text>
                  </view>
                  <view class='flex flex-wrap align-center'>
                    <image class='userHomepage_fd0_1_c7_c1_c1_c0_c1_c0_ijjj' mode="aspectFill" v-for="(val,idx) in item.star"
                      :src='STATIC_URL+"335.png"'></image>
                  </view>
                </view>
                <view class='flex flex-wrap align-center'>
                  <text class='userHomepage_fd0_1_c7_c1_c1_c1_c0_ijjj'>{{item.content}}</text>
                </view>
              </view>
            </view>
            <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData"
              :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
          </view>
          <view class='flex flex-wrap align-center justify-between userHomepage_fd0_1_c8_ijjj'>
            <view class='flex flex-wrap align-center justify-center userHomepage_fd0_1_c8_c0_ijjj'
              @tap.stop="popupShow1749177190544=true">
              <image class='userHomepage_fd0_1_c8_c0_c0_ijjj' mode="aspectFill" :src='STATIC_URL+"353.png"'></image>
              <text class='userHomepage_fd0_1_c8_c0_c1_ijjj'>{{$t('打赏')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-center userHomepage_fd0_1_c8_c1_ijjj'
              @tap.stop="getkk444eb51a4236Func()">
              <text class='userHomepage_fd0_1_c8_c0_c1_ijjj'>{{dataInfo.is_follows==1?'已关注':'关注'}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center userHomepage_fd0_1_c9_ijjj'>
          </view>
        </view>
        <!-- <image class='userHomepage_fd0_2_ijjj' mode="aspectFit" :src='STATIC_URL+"228.png"' @tap.stop="handleJumpDiy"
          data-type="back" data-url="1"></image> -->
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1749178499438" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center userHomepage_flex_1_ijjj">
          <text class='userHomepage_fd1_0_ijjj'>{{$t('提示')}}</text>
          <text class='userHomepage_fd1_1_ijjj'>{{$t('确认拉黑该用户吗？')}}</text>
          <view class='flex flex-wrap align-center userHomepage_fd1_2_ijjj'>
            <button class='userHomepage_fd1_2_c0_ijjj' @tap.stop="popupShow1749178499438=false">{{$t('取消')}}</button>
            <button class='userHomepage_fd1_2_c1_ijjj' @tap.stop="getex445027600ad7Func()">{{$t('确认')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749177190544" :mask="true" :mask-close-able="false" mode='center'>
        <!---删除弹窗flex布局开始-->
        <view class="flex flex-direction flex-wrap align-center userHomepage_flex_2_ijjj">
          <text class='userHomepage_fd2_0_ijjj'>{{$t('打赏')}}</text>
          <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd2_1_ijjj'>
            <view class='flex flex-wrap align-center userHomepage_fd2_1_c0_ijjj'>
              <benben-input class='flex-sub userHomepage_fd2_1_c0_c0_ijjj' type="number" :placeholder="$t('请输入打赏金额')"
                confirm-type="done" :maxlength="-1" :adjust-position='true'
                placeholder-style="color:rgba(190, 190, 190, 1);font-size:32rpx" v-model="price" />
              <text class='userHomepage_fd2_1_c0_c1_ijjj'>{{$t('鲜花')}}</text>
            </view>
            <view class='flex flex-wrap align-center userHomepage_fd2_1_c1_ijjj'>
              <text>{{$t('当前剩余金额：')}}</text>
              <text class='userHomepage_fd2_1_c1_c1_ijjj'>{{user_money}}</text>
              <text>{{$t('鲜花')}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center userHomepage_fd2_2_ijjj'>
            <button class='userHomepage_fd2_2_c0_ijjj' @tap="popupShow1749177190544=false">{{$t('取消')}}</button>
            <button class='userHomepage_fd2_2_c1_ijjj' @tap.stop="getmq85375055b84aFunc()">{{$t('确定')}}</button>
          </view>
        </view>

        <!---删除弹窗flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749175039236" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局2flex布局开始-->
        <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd3_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center userHomepage_fd3_0_c0_ijjj'>
              <text class='userHomepage_fd3_0_c0_c0_ijjj'>{{$t('TA的陪玩')}}</text>
              <image class='userHomepage_fd3_0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"45.png"'
                @tap.stop="popupShow1749175039236=false"></image>

              <scroll-view class='userHomepage_fd3_0_c0_c2_ijjj' :scroll-x='false' :scroll-y='true'
                :show-scrollbar='true' :enhanced="true">
                <view class='flex flex-direction align-stretch benben-scroll flex'>
                  <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd3_0_c0_c2_c0_ijjj'>
                    <template v-for='(item,key0) in dataInfo.freeserviceitems_service_name'>
                      <view class='flex flex-wrap align-center userHomepage_fd3_0_c0_c2_c0_c0_ijjj' :key='key0'>
                        <image class='userHomepage_fd3_0_c0_c2_c0_c0_c0_ijjj' mode="aspectFill"
                          :src='item. service_thumb'></image>
                        <view class='flex flex-wrap align-center justify-between flex-sub'>
                          <view class='flex flex-direction flex-wrap align-start'>
                            <text class='userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c0_ijjj'>{{item. service_name}}</text>
                            <view class='flex flex-wrap align-center'>
                              <text class='userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c1_c0_ijjj'>{{item. price}}</text>
                              <image class='userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c1_c1_ijjj' mode="aspectFit"
                                :src='STATIC_URL+"345.png"'></image>
                              <text class='userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c1_c2_ijjj'>{{$t('/小时')}}</text>
                            </view>
                          </view>
                          <view
                            class='flex flex-wrap align-center justify-center userHomepage_fd3_0_c0_c2_c0_c0_c1_c1_ijjj'
                            @tap.stop="getOrderFunc(item.aid)">
                            <image class='userHomepage_fd3_0_c0_c2_c0_c0_c1_c1_c0_ijjj' mode="aspectFit"
                              :src='STATIC_URL+"223.png"'></image>
                            <text class='userHomepage_fd3_0_c0_c2_c0_c0_c1_c1_c1_ijjj'>{{$t('找ta玩')}}</text>
                          </view>
                        </view>
                      </view>
                    </template>

                  </view>
                </view>
              </scroll-view>

            </view>
          </view>
        </view>

        <!---flex布局2flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749177516285" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局4flex布局开始-->
        <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd4_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center userHomepage_fd4_0_c0_ijjj'>
              <text class='userHomepage_fd4_0_c0_c0_ijjj'>{{$t('TA喜欢')}}</text>
              <image class='userHomepage_fd4_0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"45.png"'
                @tap.stop="popupShow1749177516285=false"></image>
            </view>
            <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd4_0_c1_ijjj'>
              <view class='flex flex-wrap align-center userHomepage_fd4_0_c1_c0_ijjj'>
                <image class='userHomepage_fd4_0_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"230.png"'></image>
                <text class='userHomepage_fd4_0_c1_c0_c1_ijjj'>{{$t('感兴趣的项目')}}</text>
              </view>

              <scroll-view class='userHomepage_fd4_0_c1_c1_ijjj' :scroll-x='false' :scroll-y='true'
                :show-scrollbar='true' :enhanced="true">
                <view class='flex align-start benben-scroll flex'>
                  <view class='flex flex-wrap align-center'>
                    <template v-for='(item,key0) in dataInfo.freeinterestsandhobbies_tag_name'>
                      <view class='flex flex-wrap align-center userHomepage_fd4_0_c1_c1_c0_c0_ijjj' :key='key0'>
                        <text class='userHomepage_fd4_0_c1_c1_c0_c0_c0_ijjj'>{{item. tag_name}}</text>
                      </view>
                    </template>

                  </view>
                </view>
              </scroll-view>

            </view>
          </view>
        </view>

        <!---flex布局4flex布局结束-->

      </benben-popup>
      <!---flex布局5flex布局开始-->
      <view class="flex benben-flex-layout flex-wrap align-center">
      </view>

      <!---flex布局5flex布局结束-->
      <benben-popup v-model="popupShow1749178725636" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局6flex布局开始-->
        <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
          <view class='flex flex-direction flex-wrap align-stretch userHomepage_fd6_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center userHomepage_fd6_0_c0_ijjj'
              @tap.stop="goReportFunc()">
              <text class='userHomepage_fd6_0_c0_c0_ijjj'>{{$t('举报')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-center userHomepage_fd6_0_c1_ijjj'
              @tap.stop="openBlackFunc()">
              <text class='userHomepage_fd6_0_c0_c0_ijjj'>{{$t('拉黑')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-center userHomepage_fd6_0_c2_ijjj'
              @tap.stop="popupShow1749178725636=false">
              <text>{{$t('取消')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局6flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1765779010434" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---举报提交成功-弹窗flex布局开始-->
        <view class="flex flex-direction align-center justify-between benben-flex-layout userHomepage_flex_7_ijjj">
          <text class='userHomepage_fd7_0_ijjj'>{{$t('提交成功')}}</text>
          <image class='userHomepage_fd7_1_ijjj' mode="aspectFit" :src='STATIC_URL+"20.png"'></image>
          <button class='userHomepage_fd7_2_ijjj' @tap.stop="popupShow1765779010434=false">{{$t('知道了')}}</button>
        </view>

        <!---举报提交成功-弹窗flex布局结束-->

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
  import pagingList from '@/common/mixin/paging_list.js';
  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},
    mixins: [pagingList],


    data() {
      return {
        "popupShow1765779010434": false,
        "popupShow1749178725636": false,
        "popupShow1749177516285": false,
        "popupShow1749175039236": false,
        "popupShow1749177190544": false,
        "popupShow1749178499438": false,
        "bannerIndexfd0_0_c0": 0,
        /** audit_status【审核状态 】
         *   pending_review_of_photo_wall【审核中照片墙】
         *   pending_review_avatar【审核中头像】
         *   freepersonalitytags_id【性格标签 id】
         *   freepersonalitytags_name【性格标签】
         *   skill【才艺技能】
         *   follows【关注数量】
         *   fans【粉丝数量】
         *   userlevel_id【会员级别】
         *   service_item_count【服务项目数量】
         *   freeplaymatelevel_name【级别】
         *   order_count【接单量】
         *   good_order【好评率】
         *   distance【距离】
         *   freeplaymatelevel_id【陪玩师等级ID】
         *   freeplaymatelevel_level【等级】
         *   city_lng【经度】
         *   city_lat【纬度】
         *   city_address【详细地址】
         *   city_district【区】
         *   city_city【市】
         *   city_province【省】
         *   user_id【会员列表ID】
         *   member_id【企业id】
         *   is_del【是否删除】
         *   sort【排序】
         *   status【状态】
         *   create_time【创建时间】
         *   update_time【更新时间】
         *   city【接单城市】
         *   is_online【在线状态】
         *   reception_crowd【接待人群】
         *   intro【简介】
         *   weight【体重】
         *   height【身高】
         *   age【年龄】
         *   sex【性别】
         *   album【照片墙】
         *   avatar【达人头像】
         *   nickname【达人昵称】
         *   user_nickname【昵称】
         *   freeinterestsandhobbies_tag_name【兴趣爱好标签】
         *   identification【达人标识】
         *   freeserviceitems_service_name【服务项目】
         *   create_id【创建人】
         *   aid【ID】 **/
        "dataInfo": {
          "aid": "",
          "create_id": "",
          "freeserviceitems_service_name": [],
          "identification": "",
          "freeinterestsandhobbies_tag_name": [],
          "user_nickname": "",
          "nickname": "",
          "avatar": "",
          "album": [],
          "sex": "",
          "age": "",
          "height": "",
          "weight": "",
          "intro": "",
          "reception_crowd": "",
          "is_online": "",
          "city": "",
          "update_time": "",
          "create_time": "",
          "status": "",
          "sort": "",
          "is_del": "",
          "member_id": "",
          "user_id": "",
          "freeserviceitems_id": "",
          "freeinterestsandhobbies_id": "",
          "city_province": "",
          "city_city": "",
          "city_district": "",
          "city_address": "",
          "city_lat": "",
          "city_lng": "",
          "freeplaymatelevel_level": "",
          "freeplaymatelevel_id": "",
          "distance": "",
          "good_order": "",
          "order_count": 0,
          "freeplaymatelevel_name": "",
          "service_item_count": "",
          "userlevel_id": "",
          "fans": "",
          "follows": "",
          "skill": "",
          "freepersonalitytags_name": [],
          "freepersonalitytags_id": "",
          "pending_review_avatar": "",
          "pending_review_of_photo_wall": "",
          "audit_status": ""
        },
        "is_follow": "",
        "avatar": "",
        "album": [],
        /** renzheng_status【认证审核状态】 **/ "renzheng_status": "",
        /** user_money【余额】 **/ "user_money": "",
        /** price【打赏金额】 **/ "price": "",
        "aid": "1",
        "minixPagingListsApi": "",
        "pageingListApiMethod": "",
        "allowOnloadGetList": false,
        "dataList": [],
        order_sn: '',
        falg: '',
        popupShow1750208772931: false,
        popupShow1750209214689: false,
        pay_password: '',
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        aid
      } = options
      if (aid !== undefined) this.aid = aid
      this.getal82c452064f97Func()
      this.getPingjiaList()
    },
    onUnload() {

    },
    onReady() {

    },
    onShow() {
      // this.getih37c7e1d7d61eFunc()
      this.getql36d04052bb00Func()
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
          order_sn: this.order_sn,
          pay_password: this.pay_password
        });

        if (data641ea9f00a6ae.data.code != 1) {
          this.$message.info(data641ea9f00a6ae.data.msg);
          return
        }
        let info641ea9f00a6ae = data641ea9f00a6ae.data;
        this.$message.info('打赏成功')
        this.pay_password = ''
        this.getql36d04052bb00Func()


      },
      //去设置密码
      goSetPassFunc() {
        this.popupShow1750209214689 = false;
        this.$urouter.navigateTo(`/pages/zfmk/paymentPass/paymentPass`);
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
        this.popupShow1749177190544 = false;

        if (this.falg == '1') {
          this.popupShow1750208772931 = true;
        } else {
          this.popupShow1750209214689 = true;
        }
      },
      goLookVideo(item) {
        uni.navigateTo({
          url: '/pages/benben-built-in/playVideo/playVideo?src=' + encodeURIComponent(item.path)
        })
      },
      //查询评价列表
      getPingjiaList() {
        this.minixPagingListsApi = global.apiUrls.post683417fe07c94;
        this.pageingListApiMethod = 'get';
        this.allowOnloadGetList = false;
        this.pagingListPostDataContent = {
          freeexpertlist_id: this.aid,
        }
        this.listData = [];
        this.dataList = this.listData;
        this.pagingListToggle();

      },
      pagingListPostData() {
        return this.pagingListPostDataContent
      },
      // 收藏
      async getCollect(){
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.dbPost(global.apiUrls.post6940d2618ad59, {
          freeexpertlist_id: this.aid
        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.getal82c452064f97Func()
      },

      //打开拉黑弹窗
      openBlackFunc() {
        this.popupShow1749178725636 = false;
        this.popupShow1749178499438 = true;
      },
      //查询达人详情
      async getal82c452064f97Func() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post682c452064f97, {
          aid: this.aid
        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;
        this.dataInfo = infodataInfo.data

        if (this.dataInfo.audit_status == '1') {
          this.avatar = this.dataInfo.pending_review_avatar
          this.album = JSON.parse(this.dataInfo.pending_review_of_photo_wall)

        } else {
          this.avatar = this.dataInfo.avatar
          this.album = this.dataInfo.album
        }
      },
      //种草-用户-关注/取消关注(2023-0423)
      async getkk444eb51a4236Func() {
        //请求方法
        //数据验证


        let datais_follow = await this.$api.post(global.apiUrls.post6444eb51a4236, {
          idol_user_id: this.dataInfo.user_id
        });

        if (datais_follow.data.code != 1) {
          this.$message.info(datais_follow.data.msg);
          return
        }
        let infois_follow = datais_follow.data;
        this.is_follow = infois_follow.data.is_follow

        if (this.is_follow == '1') {
          uni.showToast({
            title: this.$t('已关注'),
            mask: true,
            icon: 'none',
            duration: 1500
          });
        } else {
          uni.showToast({
            title: this.$t('已取消关注'),
            mask: true,
            icon: 'none',
            duration: 1500
          });
        }
        this.getal82c452064f97Func()
      },
      //种草-用户-拉黑/取消拉黑(2023-0423)
      async getex445027600ad7Func() {
        //请求方法
        //数据验证


        let data6445027600ad7 = await this.$api.dbPost(global.apiUrls.post6445027600ad7, {
          forbidden_user_id: this.dataInfo.user_id
        });
        if (!data6445027600ad7) return
        if (data6445027600ad7.data.code != 1) {
          this.$message.info(data6445027600ad7.data.msg);
          return
        }
        let info6445027600ad7 = data6445027600ad7.data;


        this.popupShow1749178499438 = false;
        uni.showToast({
          title: this.$t('拉黑成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.$urouter.navigateBack(1);
        }, 500)
      },
      //去举报
      goReportFunc() {
        this.popupShow1749178725636 = false;
        this.$urouter.navigateTo(`/pages/homePage/reportUser/reportUser?type=2&aid=${this.dataInfo.user_id}`);
      },
      //实名认证-审核情况
      async getih37c7e1d7d61eFunc() {
        //请求方法
        //数据验证


        let datarenzheng_status = await this.$api.get(global.apiUrls.post637c7e1d7d61e, {

        });

        if (datarenzheng_status.data.code != 1) {
          // this.$message.info(datarenzheng_status.data.msg);
          return
        }
        let inforenzheng_status = datarenzheng_status.data;
        this.renzheng_status = inforenzheng_status.data.status

      },
      //下单
      getOrderFunc(aid) {
        this.popupShow1749175039236 = false;
        // if (this.renzheng_status == '2') {
          this.$urouter.navigateTo(`/pages/homePage/nowOrder/nowOrder?daren_id=${this.aid}&aid=${aid}`);
        // } else if (this.renzheng_status == '1' || this.renzheng_status == '3') {
        //   this.$urouter.navigateTo(`/pages/grzx/examine/examine`);
        // } else {
        //   uni.showToast({
        //     title: this.$t('请先认证'),
        //     mask: true,
        //     icon: 'none',
        //     duration: 1500
        //   });
        //   setTimeout(() => {
        //     this.$urouter.navigateTo(`/pages/grzx/realname/realname`);
        //   }, 500)
        // }
      },
      //钱包-钱包主页
      async getql36d04052bb00Func() {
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
      //操作打赏列表
      async getmq85375055b84aFunc() {
        if (!validate(this.price, 'require')) {
          this.$message.info(this.$t('请输入打赏金额'));
          return false;
        }
        if (Number(this.price) > Number(this.user_money)) {
          return this.$message.info('余额不足，请先充值')
        }
        //请求方法
        //数据验证


        let data685375055b84a = await this.$api.post(global.apiUrls.post685375055b84a, {
          price: this.price,
          freeexpertlist_id: this.aid
        });

        if (data685375055b84a.data.code != 1) {
          this.$message.info(data685375055b84a.data.msg);
          return
        }
        let info685375055b84a = data685375055b84a.data;
        this.order_sn = info685375055b84a.data.order_sn
        this.getyhf64a4d364b44Func()

        // this.price = '';
        // this.popupShow1749177190544 = false;
        // this.popupShow1765779010434 = true;
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #FAFAFA;
    background-size: 100% auto;

    .userHomepage_flex_7_ijjj {
      width: 560rpx;
      height: 584rpx;
      border-radius: 24rpx 24rpx 24rpx 24rpx;
      background: #FFFFFF;
      padding: 72rpx 0rpx 48rpx 0rpx;

      .userHomepage_fd7_0_ijjj {
        color: #212121;
        font-size: 36rpx;
        font-weight: 600;
        line-height: 50rpx;
        text-align: left;
        font-style: normal;
      }

      .userHomepage_fd7_1_ijjj {
        width: 208rpx;
        height: 150rpx;
        border-radius: 0rpx;
      }

      .userHomepage_fd7_2_ijjj {
        border-radius: 49rpx 49rpx 49rpx 49rpx;
        width: 328rpx;
        line-height: 72rpx;
        font-size: 28rpx;
        background: #CCCCCC;
        color: #fff;
        height: 72rpx;
        font-weight: 500;
        font-style: normal;
        text-align: center;
      }
    }

    .userHomepage_fd6_0_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      padding: 12rpx 0rpx 0rpx 0rpx;
      border-radius: 24rpx 24rpx 0rpx 0rpx;

      .userHomepage_fd6_0_c0_ijjj {
        padding: 32rpx 0rpx 32rpx 0rpx;
      }

      .userHomepage_fd6_0_c1_ijjj {
        padding: 32rpx 0rpx 32rpx 0rpx;
        border-bottom: 1px solid #eee;
      }

      .userHomepage_fd6_0_c2_ijjj {
        // background: #F8F8F8;
        width: 100%;
        // height: 88rpx;
        // border-radius: 16rpx;
        color: #212121;
        font-size: 32rpx;
        font-weight: 400;
        padding: 32rpx 0;
        // margin: 0rpx 0rpx 0rpx 30rpx;
      }
    }

    .userHomepage_fd6_0_c0_c0_ijjj {
      color: #212121;
      font-size: 32rpx;
      font-weight: 400;
    }

    .userHomepage_fd4_0_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      border-radius: 24rpx 24rpx 0rpx 0rpx;

      .userHomepage_fd4_0_c0_ijjj {
        position: relative;
        padding: 36rpx 0rpx 40rpx 0rpx;

        .userHomepage_fd4_0_c0_c0_ijjj {
          color: #212121;
          font-size: 32rpx;
          font-weight: 500;
        }

        .userHomepage_fd4_0_c0_c1_ijjj {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
          position: absolute;
          top: 36rpx;
          right: 30rpx;
        }
      }

      .userHomepage_fd4_0_c1_ijjj {
        padding: 0rpx 30rpx 0rpx 30rpx;

        .userHomepage_fd4_0_c1_c0_ijjj {
          margin: 0rpx 0rpx 24rpx 0rpx;

          .userHomepage_fd4_0_c1_c0_c0_ijjj {
            width: 32rpx;
            height: 32rpx;
            border-radius: 0rpx;
            margin: 0rpx 16rpx 0rpx 0rpx;
          }

          .userHomepage_fd4_0_c1_c0_c1_ijjj {
            color: #212121;
            font-size: 24rpx;
            font-weight: 700;
          }
        }

        .userHomepage_fd4_0_c1_c1_ijjj {
          touch-action: none;
          width: 100%;
          height: 400rpx;

          .userHomepage_fd4_0_c1_c1_c0_c0_ijjj {
            background: #F2EDFE;
            background-size: 100% auto;
            border-radius: 10rpx;
            padding: 4rpx 20rpx 4rpx 20rpx;
            margin: 0rpx 16rpx 16rpx 0rpx;

            .userHomepage_fd4_0_c1_c1_c0_c0_c0_ijjj {
              color: #7C4FF0;
              font-size: 28rpx;
              font-weight: 700;
            }
          }
        }
      }
    }

    .userHomepage_fd3_0_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      border-radius: 24rpx 24rpx 0rpx 0rpx;

      .userHomepage_fd3_0_c0_ijjj {
        position: relative;
        padding: 26rpx 0rpx 26rpx 0rpx;
        border-bottom: 1px solid #eee;

        .userHomepage_fd3_0_c0_c0_ijjj {
          color: #212121;
          font-size: 32rpx;
          font-weight: 500;
        }

        .userHomepage_fd3_0_c0_c1_ijjj {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
          position: absolute;
          right: 30rpx;
          top: 30rpx;
        }

        .userHomepage_fd3_0_c0_c2_ijjj {
          touch-action: none;
          width: 100%;
          max-height: 800rpx;

          .userHomepage_fd3_0_c0_c2_c0_ijjj {
            padding: 32rpx 30rpx 0rpx 30rpx;

            .userHomepage_fd3_0_c0_c2_c0_c0_ijjj {
              margin: 0rpx 0rpx 32rpx 0rpx;

              .userHomepage_fd3_0_c0_c2_c0_c0_c0_ijjj {
                width: 100rpx;
                height: 100rpx;
                border-radius: 24rpx;
                margin: 0rpx 24rpx 0rpx 0rpx;
              }

              .userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c0_ijjj {
                color: #212121;
                font-size: 32rpx;
                font-weight: 700;
                margin: 0rpx 0rpx 34rpx 0rpx;
              }

              .userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c1_c0_ijjj {
                color: #CF8234;
                font-size: 40rpx;
                font-weight: 700;
              }

              .userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c1_c1_ijjj {
                width: 28rpx;
                height: 28rpx;
                border-radius: 0rpx;
                margin: 0rpx 9rpx 0rpx 17rpx;
              }

              .userHomepage_fd3_0_c0_c2_c0_c0_c1_c0_c1_c2_ijjj {
                color: #110B22;
                font-size: 22rpx;
                font-weight: 400;
              }

              .userHomepage_fd3_0_c0_c2_c0_c0_c1_c1_ijjj {
                background: #1B8BFA;
                width: 153rpx;
                height: 62rpx;
                border-radius: 31rpx;

                .userHomepage_fd3_0_c0_c2_c0_c0_c1_c1_c0_ijjj {
                  width: 24rpx;
                  height: 24rpx;
                  border-radius: 0rpx;
                  margin: 0rpx 9rpx 0rpx 0rpx;
                }

                .userHomepage_fd3_0_c0_c2_c0_c0_c1_c1_c1_ijjj {
                  color: #FFFFFF;
                  font-size: 24rpx;
                  font-weight: 500;
                }
              }
            }
          }
        }
      }
    }

    .userHomepage_flex_2_ijjj {
      background: #fff;
      width: 560rpx;
      border-radius: 16rpx 16rpx 16rpx 16rpx;

      .userHomepage_fd2_0_ijjj {
        font-size: 36rpx;
        font-weight: 500;
        line-height: 32rpx;
        color: #212121;
        margin: 40rpx 0rpx 40rpx 0rpx;
      }

      .userHomepage_fd2_1_ijjj {
        width: 100%;
        padding: 0rpx 26rpx 0rpx 26rpx;

        .userHomepage_fd2_1_c0_ijjj {
          background: #F8F8F8;
          background-size: 100% auto;
          border-radius: 8rpx;
          padding: 24rpx 20rpx 24rpx 20rpx;
          margin: 0rpx 0rpx 20rpx 0rpx;

          .userHomepage_fd2_1_c0_c0_ijjj {
            height: 50rpx;
            color: #BEBEBE;
            font-size: 32rpx;
            font-weight: 400;
          }

          .userHomepage_fd2_1_c0_c1_ijjj {
            color: #333333;
            font-size: 32rpx;
            font-weight: 400;
          }
        }

        .userHomepage_fd2_1_c1_ijjj {
          color: #999999;
          font-size: 22rpx;
          font-weight: 400;

          .userHomepage_fd2_1_c1_c1_ijjj {
            color: rgba(250, 87, 45, 1);
          }
        }
      }

      .userHomepage_fd2_2_ijjj {
        margin: 37rpx 0rpx 0rpx 0rpx;

        .userHomepage_fd2_2_c0_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 0rpx 16rpx;
          font-size: 32rpx;
          background: #fff;
          color: #999999;
          border-top: 1px solid #eee;
          font-weight: 400;
          width: 280rpx;
        }

        .userHomepage_fd2_2_c1_ijjj {
          line-height: 110rpx;
          border-radius: 0rpx 0rpx 16rpx 0rpx;
          font-size: 32rpx;
          background: #fff;
          color: rgba(27, 139, 250, 1);
          border-top: 1px solid #eee;
          border-left: 1px solid #eee;
          font-weight: 500;
          width: 280rpx;
        }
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

    .userHomepage_fd0_0_ijjj {
      position: relative;
    }

    .userHomepage_fd0_0_c0_ijjj {
      width: 750rpx;
      height: 722rpx;
    }

    .userHomepage_fd0_0_c0_c1_c0_ijjj {
      width: 750rpx;
      height: 722rpx;
      border-radius: 0rpx;
    }

    .userHomepage_numberfd0_0_c0_c0_ijjj {
      position: absolute;
      bottom: 35rpx;
      right: 30rpx;
      width: 80rpx;
      height: 40rpx;
      background: #000000;
      border-radius: 11rpx;
      font-size: 24rpx;
      color: #FFFFFF;
      line-height: 46rpx;
      font-weight: 400;
    }

    .userHomepage_fd0_1_ijjj {
      padding: 0rpx 24rpx 0rpx 24rpx;
      background: #FFFFFF;
      background-size: 100% auto;
      // margin: -24rpx 0rpx 0rpx 0rpx;
      border-radius: 24rpx 24rpx 0rpx 0rpx;

      .userHomepage_fd0_1_c0_ijjj {
        width: 100%;
        margin: 27rpx 0rpx 24rpx 0rpx;

        .userHomepage_fd0_1_c0_c0_ijjj {
          width: 156rpx;
          height: 156rpx;
          border-radius: 78rpx;
          margin: -80rpx 0rpx 0rpx 0rpx;
        }

        .userHomepage_fd0_1_c0_c1_c0_ijjj {
          width: 44rpx;
          height: 44rpx;
          border-radius: 0rpx;
          margin: 0rpx 40rpx 0rpx 0rpx;
        }

        .userHomepage_fd0_1_c0_c1_c1_ijjj {
          border-radius: 28rpx 28rpx 28rpx 28rpx;
          background: #1B8BFA;
          width: 156rpx;
          height: 56rpx;

          .userHomepage_fd0_1_c0_c1_c1_c2_ijjj {
            color: #FFFFFF;
            font-size: 24rpx;
            font-weight: 500;
          }
        }
      }

      .userHomepage_fd0_1_c1_ijjj {
        background: transparent;
        box-shadow: 0rpx 0rpx 24rpx 1rpx rgba(0, 0, 0, 0.03);
      }

      .userHomepage_fd0_1_c2_ijjj {
        margin: 0rpx 0rpx 64rpx 0rpx;

        .userHomepage_fd0_1_c2_c0_ijjj {
          color: #666666;
          font-size: 28rpx;
          font-weight: 500;
          margin: 0rpx 0rpx 24rpx 0rpx;
        }

        .userHomepage_fd0_1_c2_c1_c0_ijjj {
          border-radius: 16rpx 16rpx 16rpx 16rpx;
          background: #F0EFEF;
          padding: 13rpx 24rpx 13rpx 24rpx;
          margin: 0rpx 20rpx 20rpx 0rpx;
          color: #333333;
          font-size: 24rpx;
          font-weight: 500;
        }
      }

      .userHomepage_fd0_1_c8_ijjj {
        position: fixed;
        left: 0rpx;
        bottom: calc(60rpx + var(--benben-window-bottom, 0px));
        width: 100%;
        padding: 0rpx 30rpx 0rpx 30rpx;

        .userHomepage_fd0_1_c8_c0_ijjj {
          border-radius: 44rpx 44rpx 44rpx 44rpx;
          background: linear-gradient(100deg, #FA932D 0%, #FA572D 100%);
          width: 328rpx;
          height: 88rpx;

          .userHomepage_fd0_1_c8_c0_c0_ijjj {
            width: 37rpx;
            height: 40rpx;
            border-radius: 0rpx;
          }
        }

        .userHomepage_fd0_1_c8_c1_ijjj {
          border-radius: 44rpx 44rpx 44rpx 44rpx;
          background: #1B8BFA;
          width: 328rpx;
          height: 88rpx;
        }
      }

      .userHomepage_fd0_1_c9_ijjj {
        width: 100%;
        height: 200rpx;
      }
    }

    .userHomepage_fd0_1_c0_c1_c1_c0_ijjj {
      width: 28rpx;
      height: 28rpx;
      border-radius: 0rpx;
      margin: 0rpx 14rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c1_c0_ijjj {
      margin: 0rpx 0rpx 32rpx 0rpx;

      .userHomepage_fd0_1_c1_c0_c0_c0_c0_ijjj {
        font-size: 36rpx;
        font-weight: 500;
        color: #333333;
      }

      .userHomepage_fd0_1_c1_c0_c0_c0_c1_c0_ijjj {
        border-radius: 8rpx 8rpx 8rpx 8rpx;
        background: rgba(248, 103, 157, 0.12);
        padding: 3rpx 9rpx 3rpx 9rpx;
        margin: 0rpx 0rpx 0rpx 20rpx;

        .userHomepage_fd0_1_c1_c0_c0_c0_c1_c0_c1_ijjj {
          color: #F8679D;
          font-size: 20rpx;
          font-weight: 400;
        }
      }

      .userHomepage_fd0_1_c1_c0_c0_c0_c1_c1_ijjj {
        border-radius: 8rpx 8rpx 8rpx 8rpx;
        background: rgba(28, 138, 250, 0.12);
        padding: 3rpx 9rpx 3rpx 9rpx;
        margin: 0rpx 0rpx 0rpx 20rpx;

        .userHomepage_fd0_1_c1_c0_c0_c0_c1_c1_c1_ijjj {
          color: #1C8AFA;
          font-size: 20rpx;
          font-weight: 400;
        }
      }

      .userHomepage_fd0_1_c1_c0_c0_c1_ijjj {
        color: #333333;
        font-size: 24rpx;
        font-weight: 500;
        margin: 16rpx 0rpx 20rpx 0rpx;

        .userHomepage_fd0_1_c1_c0_c0_c1_c2_ijjj {
          width: 24rpx;
          height: 24rpx;
          border-radius: 0rpx;
          margin: 0rpx 0rpx 0rpx 9rpx;
        }

        .userHomepage_fd0_1_c1_c0_c0_c1_c3_ijjj {
          margin: 0rpx 0rpx 0rpx 40rpx;

          .userHomepage_fd0_1_c1_c0_c0_c1_c3_c0_ijjj {
            width: 24rpx;
            height: 24rpx;
            border-radius: 0rpx;
            margin: 0rpx 16rpx 0rpx 0rpx;
          }
        }

        .userHomepage_fd0_1_c1_c0_c0_c1_c4_ijjj {
          margin: 0rpx 0rpx 0rpx 40rpx;
          color: #666666;
          font-size: 24rpx;
          font-weight: 500;
        }
      }

      .userHomepage_fd0_1_c1_c0_c0_c2_ijjj {
        color: #666666;
        font-size: 24rpx;
        font-weight: 500;
        margin: 0rpx 0rpx 16rpx 0rpx;

        .userHomepage_fd0_1_c1_c0_c0_c2_c1_ijjj {
          margin: 0rpx 16rpx 0rpx 16rpx;
        }
      }

      .userHomepage_fd0_1_c1_c0_c0_c3_ijjj {
        color: #666666;
        font-size: 24rpx;
        font-weight: 500;
      }
    }

    .userHomepage_fd0_1_c1_c0_c0_c0_c1_c0_c0_ijjj {
      width: 18rpx;
      height: 18rpx;
      border-radius: 0rpx;
      margin: 0rpx 4rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c1_c0_c0_c1_c3_c1_ijjj {
      color: #333333;
      font-size: 24rpx;
      font-weight: 500;
    }

    .userHomepage_fd0_1_c1_c0_c0_c2_c0_c0_ijjj {
      margin: 0rpx 10rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c3_c0_ijjj {
      margin: 0rpx 0rpx 40rpx 0rpx;
    }

    .userHomepage_fd0_1_c3_c0_c0_c0_ijjj {
      width: 48rpx;
      height: 48rpx;
      border-radius: 0rpx;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c3_c0_c0_c1_ijjj {
      color: #212121;
      font-size: 32rpx;
      font-weight: 500;
      margin: 0rpx 16rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c3_c0_c0_c2_ijjj {
      color: #A1A1A1;
      font-size: 22rpx;
      font-weight: 400;
    }

    .userHomepage_fd0_1_c3_c1_c0_ijjj {
      width: 100rpx;
      height: 100rpx;
      border-radius: 24rpx;
      margin: 0rpx 24rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c3_c1_c1_c0_c0_ijjj {
      color: #212121;
      font-size: 28rpx;
      font-weight: 700;
      margin: 0rpx 0rpx 34rpx 0rpx;
    }

    .userHomepage_fd0_1_c3_c1_c1_c0_c1_c0_ijjj {
      color: #FE6718;
      font-size: 36rpx;
      font-weight: 700;
    }

    .userHomepage_fd0_1_c3_c1_c1_c0_c1_c1_ijjj {
      width: 28rpx;
      height: 28rpx;
      border-radius: 0rpx;
      margin: 0rpx 9rpx 0rpx 17rpx;
    }

    .userHomepage_fd0_1_c3_c1_c1_c0_c1_c2_ijjj {
      color: #110B22;
      font-size: 22rpx;
      font-weight: 400;
    }

    .userHomepage_fd0_1_c3_c1_c1_c1_ijjj {
      background: #FFF;
      width: 153rpx;
      height: 62rpx;
      border-radius: 31rpx 31rpx 31rpx 31rpx;
      border: 2px solid rgba(27, 139, 250, 1);
    }

    .userHomepage_fd0_1_c3_c1_c1_c1_c0_ijjj {
      width: 24rpx;
      height: 24rpx;
      border-radius: 0rpx;
      margin: 0rpx 9rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c3_c1_c1_c1_c1_ijjj {
      color: rgba(27, 139, 250, 1);
      font-size: 24rpx;
      font-weight: 500;
    }

    .userHomepage_fd0_1_c5_c0_c0_c1_ijjj {
      color: #212121;
      font-size: 32rpx;
      font-weight: 500;
      margin: 0rpx 15rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c5_c0_c1_c0_c0_ijjj {
      color: #777777;
      font-size: 24rpx;
      font-weight: 400;
    }

    .userHomepage_fd0_1_c5_c0_c1_c1_ijjj {
      width: 28rpx;
      height: 28rpx;
      border-radius: 0rpx;
      margin: 0rpx 0rpx 0rpx 14rpx;
    }

    .userHomepage_fd0_1_c5_c1_c0_c0_ijjj {
      width: 215rpx;
      height: 270rpx;
      border-radius: 12rpx;
      margin: 0rpx 20rpx 20rpx 0rpx;
    }

    .userHomepage_fd0_1_c6_c1_c0_ijjj {
      position: relative;
      margin: 0rpx 20rpx 20rpx 0rpx;

      .userHomepage_fd0_1_c6_c1_c0_c0_ijjj {
        width: 215rpx;
        height: 270rpx;
        border-radius: 12rpx;
      }

      .userHomepage_fd0_1_c6_c1_c0_c1_ijjj {
        width: 36rpx;
        height: 36rpx;
        border-radius: 0rpx;
        position: absolute;
        right: 16rpx;
        top: 16rpx;
      }
    }

    .userHomepage_fd0_1_c7_c0_c0_c2_ijjj {
      color: #999999;
      font-size: 24rpx;
      font-weight: 500;
    }

    .userHomepage_fd0_1_c7_c1_c0_ijjj {
      width: 88rpx;
      height: 88rpx;
      border-radius: 44rpx;
      margin: 0rpx 24rpx 0rpx 0rpx;
    }

    .userHomepage_fd0_1_c7_c1_c1_ijjj {
      border-bottom: 1px solid #eee;
      padding: 0rpx 0rpx 32rpx 0rpx;

      .userHomepage_fd0_1_c7_c1_c1_c0_c0_c0_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 500;
        margin: 0rpx 0rpx 12rpx 0rpx;
      }

      .userHomepage_fd0_1_c7_c1_c1_c0_c0_c1_ijjj {
        color: #BFBFBF;
        font-size: 24rpx;
        font-weight: 400;
        margin: 0rpx 0rpx 20rpx 0rpx;
      }

      .userHomepage_fd0_1_c7_c1_c1_c0_c1_c0_ijjj {
        width: 24rpx;
        height: 24rpx;
        border-radius: 0rpx;
        margin: 0rpx 0rpx 0rpx 12rpx;
      }

      .userHomepage_fd0_1_c7_c1_c1_c1_c0_ijjj {
        color: #333333;
        font-size: 28rpx;
        font-weight: 500;
      }
    }

    .userHomepage_fd0_1_c8_c0_c1_ijjj {
      color: #FFFFFF;
      font-size: 32rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 0rpx 12rpx;
    }

    .userHomepage_fd0_2_ijjj {
      width: 20rpx;
      height: 35rpx;
      border-radius: 0rpx;
      position: fixed;
      top: 88rpx;
      left: 32rpx;
    }
  }

  ::v-deep .userHomepage_swiperDotfd0_0_c0_ijjj {
    position: absolute;
    bottom: 20rpx;
    left: 0rpx;
    right: 0rpx;
  }

  ::v-deep .userHomepage_swiperDotSelectedfd0_0_c0_ijjj {
    width: 16rpx;
    height: 16rpx;
    border-radius: 100rpx 100rpx 100rpx 100rpx;
    background: #00A7FF;
    border: 1px solid #00A7FF;
    margin: 0rpx 6rpx 0rpx 0rpx;
    font-size: 24rpx;
    color: #fff;
  }

  ::v-deep .userHomepage_swiperDotUnselectedfd0_0_c0_ijjj {
    width: 16rpx;
    height: 16rpx;
    border-radius: 100rpx 100rpx 100rpx 100rpx;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(0, 0, 0, 0.3);
    margin: 0rpx 6rpx 0rpx 0rpx;
    font-size: 24rpx;
    color: #fff;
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
