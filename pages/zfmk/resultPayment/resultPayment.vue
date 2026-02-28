<template>
    <page-body   >
        <view class="page" >
    <view class="flex flex-wrap align-center justify-between benben-position-layout flex resultPayment_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex flex-wrap align-center resultPayment_fd0_0_ijjj'   @tap.stop="handleJumpDiy" data-type="back" data-url="1"   >
        <image class='resultPayment_fd0_0_c0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"39.png"'></image>
</view>
<text class='resultPayment_fd0_1_ijjj'  >{{$t('支付结果')}}</text>
    <view   class='flex flex-wrap align-center resultPayment_fd0_0_ijjj'      >
        </view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>
<!---flex布局flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center benben-flex-layout"    >
        <image class='resultPayment_fd1_0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"282.png"'></image>
<text class='resultPayment_fd1_1_ijjj'  >{{$t('支付成功')}}</text>
    <view   class='flex flex-wrap align-center'      >
        <text class='resultPayment_fd1_2_c0_ijjj'  >{{$t('支付方式')}}</text>
<text class='resultPayment_fd1_2_c1_ijjj'  >{{paymentResults.pay_type}}</text>
</view>
    <view   class='flex flex-wrap align-center resultPayment_fd1_3_ijjj'      >
        <text class='resultPayment_fd1_2_c0_ijjj'  >{{$t('支付时间')}}</text>
<text class='resultPayment_fd1_2_c1_ijjj'  >{{paymentResults.pay_time}}</text>
</view>
<button class='resultPayment_fd1_4_ijjj'    >{{$t('查看订单')}}</button>
<button class='resultPayment_fd1_5_ijjj'  @tap.stop="toHomeDiy()"  >{{$t('返回')}}</button>
</view>
        
<!---flex布局flex布局结束-->
    
    
        </view>
    </page-body>
</template>
<script>
    import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        
        
        data(){
			return {"order_sn":"GD20230625191945142064",/** order_type【支付类型: 3 普通订单 5 拼团订单 6 秒杀订单】
*   pay_time【支付时间】
*   pay_type【支付方式】 **/ "paymentResults":{"pay_type":"","pay_time":"","order_type":""}};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            let {order_sn}=options
if (order_sn !== undefined) this.order_sn = order_sn
this.paymentResultsFunc()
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
            
            
                            //支付结果
                async paymentResultsFunc(){
                        //请求方法
    //数据验证
    
    
  let datapaymentResults = await this.$api.post(global.apiUrls.post64215178a23ec, {
    order_sn:this.order_sn
  });
  
  if (datapaymentResults.data.code != 1) {
    this.$message.info(datapaymentResults.data.msg);
    return
  } 
  let infopaymentResults = datapaymentResults.data;
  this.paymentResults = infopaymentResults.data
  
                }
		}
    };
</script> 
<style lang="scss" scoped>
           .page{
            width: 100vw;
            overflow-x: hidden;
            min-height: calc(100vh - var(--benben-window-bottom,0px));
            background:#fff;background-size: 100% auto;
            .resultPayment_fd1_0_ijjj{
        width:250rpx;height:180rpx;border-radius:0rpx 0rpx 0rpx 0rpx;margin:88rpx 0rpx 0rpx 0rpx;
    }
    .resultPayment_fd1_1_ijjj{
        color:#000000;font-size:32rpx;font-weight:500;line-height:45rpx;margin:40rpx 0rpx 30rpx 0rpx;
    }
    .resultPayment_fd1_2_c0_ijjj{
        color:rgba(153, 153, 153, 1);font-size:28rpx;font-weight:400;line-height:40rpx;margin:0rpx 10rpx 0rpx 0rpx;
    }
    .resultPayment_fd1_2_c1_ijjj{
        color:rgba(153, 153, 153, 1);font-size:28rpx;font-weight:400;line-height:40rpx;
    }
    .resultPayment_fd1_3_ijjj{
        margin:16rpx 0rpx 87rpx 0rpx;
    }
    .resultPayment_fd1_4_ijjj{
        border-radius:44rpx 44rpx 44rpx 44rpx;font-size:28rpx;background:var(--benbenbgColor7);color:#fff;width:280rpx;height:72rpx;line-height:72rpx;
    }
    .resultPayment_fd1_5_ijjj{
        border-radius:44rpx;font-size:28rpx;background:#F6F6F6;color:#333333;width:280rpx;height:72rpx;border:1px solid var(--benbenbdColor0);line-height:72rpx;margin:33rpx 0rpx 112rpx 0rpx;font-weight:500;
    }
    .resultPayment_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:#fff;background-size:100% auto !important;
        .resultPayment_fd0_1_ijjj{
        color:#333333;font-size:36rpx;font-weight:500;line-height:50rpx;
    }}
    .resultPayment_fd0_0_ijjj{
        width:100rpx;height:88rpx;
        .resultPayment_fd0_0_c0_ijjj{
        width:20rpx;height:36rpx;border-radius:0rpx 0rpx 0rpx 0rpx;margin:0rpx 0rpx 0rpx 32rpx;
    }}}
</style>