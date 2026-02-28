<template>
    <page-body   >
        <view class="page" >
    <view class="flex align-stretch benben-position-layout flex balanceDetail_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex align-center justify-between flex-sub balanceDetail_fd0_0_ijjj'      >
            <view   class='flex align-center balanceDetail_fd0_0_c0_ijjj'   @tap.stop="handleJumpDiy" data-type="back" data-url="1"   >
        <text class='fu-iconfont2  balanceDetail_fd0_0_c0_c0_ijjj'  >&#xE794;</text>
</view>
    <view   class='flex align-center'      >
        <text class='balanceDetail_fd0_0_c1_c0_ijjj'  >{{$t('余额明细')}}</text>
</view>
    <view   class='flex align-center justify-end balanceDetail_fd0_0_c0_ijjj'   @tap.stop="popupShow1691659161301=true"   >
        <image class='balanceDetail_fd0_0_c2_c0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"408.png"'  ></image>
</view>
</view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>
<!---flex布局flex布局开始-->
 <view class="flex flex-direction align-stretch benben-flex-layout"    >
        <view>
        <benben-flex-tabs class-text='balanceDetail_benbenTabsfd1_0_ijjj'  v-model="tabs" ref="benben_tabsfd1_0" select-mark="benben_tabsfd1_0" key="benben_tabsfd1_0" :open-title-type='false' :open-sticky='true' :top='88' :is-show-content='false' :scrollspy='false'  :tabs-info.sync="tabsInfofd1_0" @change="getListFunc()" >
            
                    <scroll-view :throttle='false'
          @scroll="tabsInfofd1_0.scrollX = $event.detail.scrollLeft"
          id="benben_tabsfd1_0"
          class="benben-tabs"
          style="width:750rpx"
          :scroll-x="true"
          :scroll-left="tabsInfofd1_0.moveX"
          scroll-with-animation="all .3s ease"
          :show-scrollbar='false'
          :enhanced="true"
        >
          <view class="benben-tabs-content" id="benben_tabsfd1_0-content">
            <view id="benben_tabsfd1_0-title" class="benben-tabs-title flex align-center flex ">
                        <view 
                :class="{ 'checkTitlefd1_0_ijjj': tabs == '0', 'flex flex-wrap align-center balanceDetail_titlefd1_0_c3_ijjj': true }"
                @tap="tabs = '0'"
                :id="`benben_tabsfd1_0-title-item-${'0'}`"
                
                
              >
                
<text   >{{$t('全部')}}</text>

              </view>            <view 
                :class="{ 'checkTitlefd1_0_ijjj': tabs == '1', 'flex flex-wrap align-center balanceDetail_titlefd1_0_c4_ijjj': true }"
                @tap="tabs = '1'"
                :id="`benben_tabsfd1_0-title-item-${'1'}`"
                
                
              >
                
<text   >{{$t('收入记录')}}</text>

              </view>            <view 
                :class="{ 'checkTitlefd1_0_ijjj': tabs == '2', 'flex flex-wrap align-center': true }"
                @tap="tabs = '2'"
                :id="`benben_tabsfd1_0-title-item-${'2'}`"
                
                
              >
                
<text   >{{$t('支出记录')}}</text>

              </view>
            </view>
            <view :style="{ left: tabsInfofd1_0.lineleft, maxWidth: tabsInfofd1_0.lineWidth ,}" id="benben_tabsfd1_0-line" class="benben-tabs-line flex benben-flex-tabs-line balanceDetail_linefd1_0_ijjj" :class="{'benben-tabs-line-active':tabsInfofd1_0.isInit}"></view>
          </view>
        </scroll-view>
            
        </benben-flex-tabs>
        
</view>
    <view   class='flex flex-direction align-stretch balanceDetail_fd1_1_ijjj'      >
            <template v-for = '(item,key0) in dataMessage'>
    <view   class='flex flex-wrap align-center justify-between balanceDetail_fd1_1_c0_ijjj'       :key='key0'>
            <view   class='flex flex-direction flex-wrap align-stretch flex-sub'      >
        <text class='balanceDetail_fd1_1_c0_c0_c0_ijjj'  >{{item.remark}}</text>
<text class='balanceDetail_fd1_1_c0_c0_c1_ijjj'  >{{item.create_time}}</text>
</view>
    <view   class='flex flex-wrap align-center balanceDetail_fd1_1_c0_c1_ijjj'      >
        <text class='balanceDetail_fd1_1_c0_c1_c0_ijjj'    v-if= "item.money_type=='1'"  >+</text>
<text class=' balanceDetail_fd1_1_c0_c1_c1_ijjj'   >
    <text class=' balanceDetail_price1_fd1_1_c0_c1_c1_ijjj' >{{ item.change_money | frontPrice }}</text><text class=' balanceDetail_price1_fd1_1_c0_c1_c1_ijjj' >{{ item.change_money | laterPrice }}</text>
</text>
</view>
</view>
    </template>
    <fu-empty :pagingListLoadedAll="pagingListLoadedAll" :pagingListNoListData="pagingListNoListData" :listDataLength="listDataLength" :isLoadInit="isLoadInit"></fu-empty>
</view>
</view>
        
<!---flex布局flex布局结束-->
<benben-popup v-model="popupShow1691659161301" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---flex布局flex布局开始-->
 <view class="flex benben-flex-layout flex-wrap align-center"    >
        <benben-calendar-diy  mode='range' year-arrow-color='#666666' month-arrow-color='#666666' start-text=' ' end-text=' ' active-bg-color='rgba(41,121,255,1)' range-bg-color='rgba(41,121,255,0.13)' :future='false' :change-title='true' :change-year='true' :change-month='true' class='balanceDetail_fd2_0_ijjj'  @change="getListFunc()"  :start-time.sync="time_start" :end-time.sync="time_end"></benben-calendar-diy>
</view>
        
<!---flex布局flex布局结束-->
    
</benben-popup>
    
    
        </view>
    </page-body>
</template>
<script>
    import pagingList from '@/common/mixin/paging_list.js';
import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        mixins: [pagingList],
        
        data(){
			return {"popupShow1691659161301":false,"tabsInfofd1_0":{ lineleft: '', lineWidth: '', moveX: 0, scrollX: 0, PageScrollX: 0, isInit: false },"minixPagingListsApi":"","pageingListApiMethod":"","allowOnloadGetList":false,"tabs":"0","dataMessage":[],/** time_start【开始时间】 **/ "time_start":"",/** time_end【结束时间】 **/ "time_end":""};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            this.getListFunc()
		},
        onUnload() {
                
        },
		onReady(){
            
		},
		onShow(){
            
		},
		onHide(){
            
            
		},
		onResize(){
            
		},
		onPullDownRefresh(){
            
		},
		onReachBottom(e){
            
		},
		onPageScroll(e){
            
		},
		methods:{
            
            
                            //钱包-余额明细
                 getListFunc(){
                                    this.minixPagingListsApi = global.apiUrls.post636dfee37deef;
                this.pageingListApiMethod = 'get';
                this.allowOnloadGetList = false;
                this.pagingListPostDataContent = {create_time:this.time_start,money_type:this.tabs,end_time:this.time_end}
                this.listData = [];
                this.dataMessage = this.listData;
                this.pagingListToggle();
                
    this.popupShow1691659161301 = false;
                },
                pagingListPostData(){
                    return this.pagingListPostDataContent
                }
		}
    };
</script> 
<style lang="scss" scoped>
           .page{
            width: 100vw;
            overflow-x: hidden;
            min-height: calc(100vh - var(--benben-window-bottom,0px));
            background:#F8F8F8;background-size: 100% auto;
            .balanceDetail_fd2_0_ijjj{
        width:622rpx;background:#ffffff;border-radius:24rpx;padding:12rpx 012rpx 012rpx 012rpx;
    }
    .checkTitlefd1_0_ijjj{
        font-weight:700 !important;font-size:32rpx !important;color:#0B85FD !important;background-color:rgba(255, 255, 255, 1) !important;
    }
    .balanceDetail_linefd1_0_ijjj{
        width:50rpx;height:8rpx;top:85rpx;background:var(--benbenbgColor2);background-size:100% auto !important;border-radius:10rpx 10rpx 10rpx 10rpx;
    }
    .balanceDetail_titlefd1_0_c3_ijjj{
        margin:0rpx 140rpx 0rpx 107rpx;
    }
    .balanceDetail_titlefd1_0_c4_ijjj{
        margin:0rpx 120rpx 0rpx 0rpx;
    }
    .balanceDetail_fd1_1_ijjj{
        background:var(--benbenbgColor1);background-size:100% auto;margin:20rpx 0rpx 0rpx 0rpx;
        .balanceDetail_fd1_1_c0_ijjj{
        border-bottom:1px solid #eee;padding:32rpx 0rpx 32rpx 0rpx;margin:0rpx 32rpx 0rpx 32rpx;
        .balanceDetail_fd1_1_c0_c0_c0_ijjj{
        font-size:32rpx;font-weight:400;color:#333333;padding:0rpx 24rpx 0rpx 0rpx;-webkit-line-clamp:1;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;
    }    .balanceDetail_fd1_1_c0_c0_c1_ijjj{
        font-size:24rpx;font-weight:400;color:rgba(191, 191, 191, 1);margin:16rpx 0rpx 0rpx 0rpx;
    }    .balanceDetail_fd1_1_c0_c1_ijjj{
        color:rgba(250, 32, 51, 1);font-weight:500;font-size:32rpx;
        .balanceDetail_fd1_1_c0_c1_c0_ijjj{
        font-size:32rpx;font-weight:700;color:var(--benbenFontColor5);margin:0rpx 5rpx 0rpx 0rpx;
    }    .balanceDetail_fd1_1_c0_c1_c1_ijjj{
        color:var(--benbenFontColor5);font-weight:600;
    }}}}
    .balanceDetail_price1_fd1_1_c0_c1_c1_ijjj{
        font-size:32rpx;color:var(--benbenFontColor5);font-weight:700;
    }
    .balanceDetail_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:#fff;background-size:100% auto !important;
        .balanceDetail_fd0_0_ijjj{
        padding:0rpx 32rpx 0rpx 32rpx;line-height:88rpx;
        .balanceDetail_fd0_0_c1_c0_ijjj{
        font-size:36rpx;font-weight:500;color:#333;
    }}}
    .balanceDetail_fd0_0_c0_ijjj{
        width:180rpx;
        .balanceDetail_fd0_0_c0_c0_ijjj{
        font-size:32rpx;font-weight:500;color:#333;
    }}
    .balanceDetail_fd0_0_c2_c0_ijjj{
        width:36rpx;height:36rpx;border-radius:0rpx 0rpx 0rpx 0rpx;
    }}
    ::v-deep .balanceDetail_benbenTabsfd1_0_ijjj{
        width:750rpx;height:94rpx;white-space:nowrap;background:#fff;text-align:center;font-size:32rpx;font-weight:400;color:rgba(102, 102, 102, 1);
    }
</style>