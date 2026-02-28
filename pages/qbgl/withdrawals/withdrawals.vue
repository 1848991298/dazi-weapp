<template>
    <page-body   >
        <view class="page" >
    <view class="flex align-stretch benben-position-layout flex withdrawals_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex align-center justify-between flex-sub withdrawals_fd0_0_ijjj'      >
            <view   class='flex align-center withdrawals_fd0_0_c0_ijjj'   @tap.stop="handleJumpDiy" data-type="back" data-url="1"   >
        <text class='fu-iconfont2  withdrawals_fd0_0_c0_c0_ijjj'  >&#xE794;</text>
</view>
    <view   class='flex align-center'      >
        <text class='withdrawals_fd0_0_c1_c0_ijjj'  >{{$t('提现')}}</text>
</view>
    <view   class='flex align-center justify-end withdrawals_fd0_0_c0_ijjj'   @tap.stop="handleJumpDiy" data-type="navigateTo" :data-url="`/pages/qbgl/withdrawalDetail/withdrawalDetail`"   >
        <text class='withdrawals_fd0_0_c2_c0_ijjj'      >{{$t('明细')}}</text>
</view>
</view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>

 <view class="flex flex-direction align-stretch benben-flex-layout withdrawals_flex_1_ijjj"    >
            <view   class='flex flex-direction align-stretch withdrawals_fd1_0_ijjj'      >
        <text class='withdrawals_fd1_0_c0_ijjj'  >{{$t('输入提现金额')}}</text>
    <view   class='flex flex-wrap align-center justify-between withdrawals_fd1_0_c1_ijjj'      >
            <view   class='flex flex-wrap align-center flex-sub withdrawals_fd1_0_c1_c0_ijjj'      >
        <text class='withdrawals_fd1_0_c1_c0_c0_ijjj'  >￥</text>
<benben-input class='flex-sub withdrawals_fd1_0_c1_c0_c1_ijjj'   type="text" :placeholder="`账户余额${dataMoney.withdrawal_money}`" confirm-type="done" :maxlength="-1" placeholder-style="color:#999;font-size:32rpx"  v-model="cash_fee" />
</view>
<text class='withdrawals_fd1_0_c1_c1_ijjj'     @tap.stop="allmoneyFunc()" >{{$t('全部')}}</text>
</view>
    <view   class='flex flex-wrap align-center withdrawals_fd1_0_c2_ijjj'      >
        <text class='withdrawals_fd1_0_c2_c0_ijjj'  >{{rules}}</text>
<text class='fu-iconfont2  withdrawals_fd1_0_c2_c1_ijjj'   @tap.stop="popupShow1673862116532=true" >&#xE600;</text>
</view>
</view>
    <view   class='flex flex-direction align-stretch withdrawals_fd1_1_ijjj'      >
        <text class='withdrawals_fd1_1_c0_ijjj'  >{{$t('请选择提现方式')}}</text>
    <template v-for = '(item,key0) in dataType'>
    <view   class='flex flex-wrap align-center withdrawals_fd1_1_c1_ijjj'   @tap.stop="getselectmessageFunc(item)"    :key='key0'>
        <image class='withdrawals_fd1_1_c1_c0_ijjj'  mode="aspectFit"  :src='item.thumb'></image>
<text class='withdrawals_fd1_1_c1_c1_ijjj'  >{{item.method_name}}</text>
<image class='withdrawals_fd1_1_c1_c2_ijjj'  mode="aspectFit"  :src='STATIC_URL+"37.png"'  v-if= " item.method_code==embody_id"></image><image class='withdrawals_fd1_1_c1_c2_ijjj'  mode="aspectFit"  :src='STATIC_URL+"102.png"'  v-if= " item.method_code!=embody_id"></image>
</view>
    </template>
    
</view>
    <view   class='flex flex-wrap align-center justify-center withdrawals_fd1_2_ijjj'      >
        <button class='withdrawals_fd1_2_c0_ijjj'  @tap.stop="queryMessageFunc()"  >{{$t('提交')}}</button>
</view>
</view>
        

<benben-popup v-model="popupShow1673862116532" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---富文本弹窗flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center benben-flex-layout"    >
            <view   class='flex flex-direction flex-wrap align-center withdrawals_fd2_0_ijjj'      >
        <text class='withdrawals_fd2_0_c0_ijjj'  >{{dataEssay.name}}</text>
    
    <scroll-view  class='withdrawals_fd2_0_c1_ijjj'  :scroll-x='false' :scroll-y='true' :show-scrollbar='false'      :enhanced="true">
        <view class='flex flex-direction align-stretch benben-scroll flex' >
                    <jyf-parser class='withdrawals_fd2_0_c1_c0_ijjj'  :html="dataEssay.content | richTextFormat"  >
        </jyf-parser>
</view>
    </scroll-view>
    
</view>
<image class='withdrawals_fd2_1_ijjj'  mode="aspectFit"  :src='STATIC_URL+"101.png"' @tap.stop="popupShow1673862116532=false" ></image>
</view>
        
<!---富文本弹窗flex布局结束-->
    
</benben-popup>
<benben-popup v-model="popupShow1686628262181" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---未绑定微信弹窗flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center withdrawals_flex_3_ijjj"    >
        <text class='withdrawals_fd3_0_ijjj'  >{{$t('还未绑定微信,是否前往绑定?')}}</text>
    <view   class='flex align-center'      >
        <button class='withdrawals_fd3_1_c0_ijjj'  @tap.stop="popupShow1686628262181=false"  >{{$t('取消')}}</button>
<button class='withdrawals_fd3_1_c1_ijjj'  @tap.stop="gowxFunc()"  >{{$t('确定')}}</button>
</view>
</view>
        
<!---未绑定微信弹窗flex布局结束-->
    
</benben-popup>
<benben-popup v-model="popupShow1686628821361" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---未绑定支付宝弹窗flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center withdrawals_flex_4_ijjj"    >
        <text class='withdrawals_fd4_0_ijjj'  >{{$t('还未绑定支付宝,是否前往绑定?')}}</text>
    <view   class='flex align-center'      >
        <button class='withdrawals_fd4_1_c0_ijjj'  @tap.stop="popupShow1686628821361=false"  >{{$t('取消')}}</button>
<button class='withdrawals_fd4_1_c1_ijjj'  @tap.stop="goalipayFunc()"  >{{$t('确定')}}</button>
</view>
</view>
        
<!---未绑定支付宝弹窗flex布局结束-->
    
</benben-popup>
<benben-popup v-model="popupShow1686629150177" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---未绑定银行卡弹窗flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center withdrawals_flex_5_ijjj"    >
        <text class='withdrawals_fd5_0_ijjj'  >{{$t('还未绑定银行卡,是否前往绑定?')}}</text>
    <view   class='flex flex-wrap align-center'      >
        <button class='withdrawals_fd5_1_c0_ijjj'  @tap.stop="popupShow1686629150177=false"  >{{$t('取消')}}</button>
<button class='withdrawals_fd5_1_c1_ijjj'  @tap.stop="gobankFunc()"  >{{$t('确定')}}</button>
</view>
</view>
        
<!---未绑定银行卡弹窗flex布局结束-->
    
</benben-popup>
<benben-popup v-model="popupShow1701238216977" :mask="true" :mask-close-able="true"  mode='center'  >
    
 <view class="flex benben-flex-layout flex-wrap align-center"    >
            <view   class='flex flex-direction flex-wrap align-center withdrawals_fd6_0_ijjj'      >
        <text class='withdrawals_fd6_0_c0_ijjj'  >{{$t('请输入密码')}}</text>
<benben-digital-password  :box-num='6' mode='password' class-text='flex flex align-center justify-center withdrawals_fd6_0_c1_ijjj'    v-model="pay_password" :init-open.sync="xianshi">
<template #default="{ content, active, index }">
<view :key="index" v-if="active" class="flex align-center justify-center active-digital-password withdrawals_flex_password_active_fd6_0_c1_ijjj" >
  {{ content }}
</view>
<view :key="index" v-else class="flex align-center justify-center withdrawals_flex_password_noActive_fd6_0_c1_ijjj" >
  {{ content }}
</view>
</template>
</benben-digital-password>
    <view   class='flex align-stretch withdrawals_fd6_0_c2_ijjj'      >
        <button class='withdrawals_fd6_0_c2_c0_ijjj'  @tap.stop="closePopupFunc()"  >{{$t('取消')}}</button>
<button class='withdrawals_fd6_0_c2_c1_ijjj'  @tap.stop="codeConfrimFunc()"  >{{$t('确定')}}</button>
</view>
</view>
</view>
        

    
</benben-popup>
<benben-popup v-model="popupShow1701238442279" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---基础弹窗flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center withdrawals_flex_7_ijjj"    >
        <text class='withdrawals_fd7_0_ijjj'  >{{$t('是否前往设置支付密码？')}}</text>
    <view   class='flex align-center'      >
        <button class='withdrawals_fd7_1_c0_ijjj'  @tap.stop="popupShow1701238442279=false"  >{{$t('取消')}}</button>
<button class='withdrawals_fd7_1_c1_ijjj'  @tap.stop="gopswdFunc()"  >{{$t('确定')}}</button>
</view>
</view>
        
<!---基础弹窗flex布局结束-->
    
</benben-popup>
    
    
        </view>
    </page-body>
</template>
<script>
    import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        
        
        data(){
			return {"popupShow1701238442279":false,"popupShow1701238216977":false,"popupShow1686629150177":false,"popupShow1686628821361":false,"popupShow1686628262181":false,"popupShow1673862116532":false,/** embody_id【选中类型id】 **/ "embody_id":"wx",/** introduce【简介】
*   content【内容】
*   thumb_img【内容图片】
*   name【页面标题】 **/ "dataEssay":{"aid":"","name":"","thumb_img":"","content":"","introduce":""},/** cash_fee【输入金额】 **/ "cash_fee":"","dataMessage":[],"dataType":[],/** user_id【用户id】
*   create_time【创建时间】
*   discounts_money【自购省总额】
*   share_money【分享赚总额】
*   withdrawal_money【可提现金额】
*   total_order_commission_money【产生佣金订单累计总金额】
*   commission【分销佣金】
*   count_score【累计获取积分】
*   score【会员积分】
*   empirical【成长值】
*   total_revenue_virtual_money【总收入虚拟币】
*   total_revenue_money【总收入金额】
*   total_consumption_virtual_money【总消费虚拟币】
*   total_consumption_money【总消费金额】
*   freeze_money【冻结金额】
*   user_money【会员余额】
*   aid【ID】 **/ "dataMoney":{"aid":"","user_money":"","freeze_money":"","total_consumption_money":"","total_consumption_virtual_money":"","total_revenue_money":"","total_revenue_virtual_money":"","empirical":"","score":"","count_score":"","commission":"","total_order_commission_money":"","withdrawal_money":"","share_money":"","discounts_money":"","create_time":"","user_id":""},"is_bind":"","method_fee":"","method_max":"","method_min":"","rules":"","method_name":"微信","pay_password":"","payID":"wxpay","xianshi":true,/** isSetPayCode【是否设置支付密码】
*   falg【是否已设置支付密码0 未设置 1 已设置】 **/ "isSetPayCode":{"falg":0},/** payCodeIsTrue【支付密码是否正确】
*   falg【是否已设置支付密码0 未设置 1 已设置】 **/ "payCodeIsTrue":{"falg":0},"order_sn":"GD20230625191830714165","order_type":"3"};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            let {order_sn,order_type}=options
if (order_sn !== undefined) this.order_sn = order_sn
if (order_type !== undefined) this.order_type = order_type
this.getWenzhangFunc()
		},
        onUnload() {
                
        },
		onReady(){
            
		},
		onShow(){
            this.searchAccountFunc()
this.getMoneyFunc()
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
            
            
                            //点击全部
                 allmoneyFunc(){
                       this.cash_fee = this.dataMoney.withdrawal_money;
                },
                //获取支付方式
                async searchAccountFunc(){
                        //请求方法
    //数据验证
    
    
  let datadataType = await this.$api.get(global.apiUrls.post62fc4f70a9d44, {
    scene:'money'
  });
  
  if (datadataType.data.code != 1) {
    this.$message.info(datadataType.data.msg);
    return
  } 
  let infodataType = datadataType.data;
  this.dataType = infodataType.data
  
    if(this.dataType){
                  this.is_bind = this.dataType[0].is_bind;
                  this.method_fee = this.dataType[0].method_fee;
                  this.method_max = this.dataType[0].method_max;
                  this.method_min = this.dataType[0].method_min;
                  this.rules = this.dataType[0].rules;
                  this.embody_id = this.dataType[0].method_code;
                  this.method_name = this.dataType[0].method_name;
                }
                    this.getMoneyFunc()
                },
                //获取选择类型信息
                 getselectmessageFunc(item){
                        this.is_bind = item.is_bind;
                this.method_fee = item.method_fee;
                this.method_max = item.method_max;
                this.method_min = item.method_min;
                this.rules = item.rules;
                this.embody_id = item.method_code;
                this.method_name = item.method_name;
    if( this.is_bind==0){
            if( this.embody_id=='wx'){
                            this.$message.info('还未绑定微信，请先绑定微信');
    }
    if( this.embody_id=='alipay'){
                            this.$message.info('还未绑定支付宝，请先绑定支付宝');
    }
    if( this.embody_id=='bank'){
                            this.$message.info('还未绑定银行卡，请先绑定银行卡');
    }
    }
                },
                //提现
                 queryMessageFunc(){
                                if(!validate(this.cash_fee,'require')){
                 this.$message.info(this.$t('请输入提现金额'));
                 return false;
            }
    if( this.cash_fee>+this.dataMoney.withdrawal_money){
           this.cash_fee = '';
                    this.$message.info('余额不足，请重新输入金额');
                return
    }
    if( this.is_bind==0){
            if( this.embody_id=='wx'){
            this.popupShow1686628262181 = true;
    }
    else if( this.embody_id=='alipay'){
            this.popupShow1686628821361 = true;
    }
    else if( this.embody_id=='bank'){
            this.popupShow1686629150177 = true;
    }
    }
    else{
                            this.verifyPayCodeFunc()
    }
                },
                //跳转绑定微信
                 gowxFunc(){
                        this.popupShow1686628262181 = false;
    this.$urouter.navigateTo(`/pages/qbgl/bindWechat/bindWechat`);
                },
                //跳转支付宝
                 goalipayFunc(){
                        this.popupShow1686628821361 = false;
    this.$urouter.navigateTo(`/pages/qbgl/bindAlipay/bindAlipay`);
                },
                //跳转银行卡
                 gobankFunc(){
                        this.popupShow1686629150177 = false;
    this.$urouter.navigateTo(`/pages/qbgl/bindBankCard/bindBankCard`);
                },
                //发送提现接口
                async postWithdrawalFunc(){
                                if(!validate(this.pay_password,'require')){
                 this.$message.info(this.$t('请输入支付密码'));
                 return false;
            }
    //请求方法
    //数据验证
    
    
  let datadataMessage = await this.$api.post(global.apiUrls.post636e4ff0626ef, {
    account_type:this.embody_id,cash_fee:this.cash_fee
  });
  
  if (datadataMessage.data.code != 1) {
    this.$message.info(datadataMessage.data.msg);
    return
  } 
  let infodataMessage = datadataMessage.data;
  this.dataMessage = infodataMessage.data
  
    this.$urouter.redirectTo(`/pages/qbgl/application/application?type=${this.method_name}&money=${this.cash_fee}`);
                },
                //获取可提现金额
                async getMoneyFunc(){
                        //请求方法
    //数据验证
    
    
  let datadataMoney = await this.$api.get(global.apiUrls.post636d04052bb00, {
    
  });
  
  if (datadataMoney.data.code != 1) {
    this.$message.info(datadataMoney.data.msg);
    return
  } 
  let infodataMoney = datadataMoney.data;
  this.dataMoney = infodataMoney.data
  
                },
                //系统文章--获取系统单页内容
                async getWenzhangFunc(){
                        //请求方法
    //数据验证
    
    
  let datadataEssay = await this.$api.get(global.apiUrls.post641568f1b6f87, {
    column_id:'3'
  });
  
  if (datadataEssay.data.code != 1) {
    this.$message.info(datadataEssay.data.msg);
    return
  } 
  let infodataEssay = datadataEssay.data;
  this.dataEssay = infodataEssay.data
  
                },
                //关闭弹窗
                 closePopupFunc(){
                       this.pay_password = '';
    this.popupShow1701238216977 = false;
                },
                //校验支付密码
                async verifyPayCodeFunc(){
                        //请求方法
    //数据验证
    
    
  let dataisSetPayCode = await this.$api.post(global.apiUrls.post5f64a4d364b44, {
    
  });
  
  if (dataisSetPayCode.data.code != 1) {
    this.$message.info(dataisSetPayCode.data.msg);
    return
  } 
  let infoisSetPayCode = dataisSetPayCode.data;
  this.isSetPayCode = infoisSetPayCode.data
  
    if( this.isSetPayCode.falg==0){
            this.popupShow1701238442279 = true;
    }
    else{
            this.popupShow1701238216977 = true;
    }
                },
                //跳转设置支付密码
                 gopswdFunc(){
                        this.popupShow1701238442279 = false;
    this.$urouter.navigateTo(`/`);
                },
                //确认密码
                async codeConfrimFunc(){
                                if(!validate(this.pay_password,'require')){
                 this.$message.info(this.$t('请输入支付密码'));
                 return false;
            }
    let datapayCodeIsTrue = await this.$api.post(global.apiUrls.post5f64a4d364b44, {
                    pay_password: this.pay_password
                });

                if (datapayCodeIsTrue.data.code != 1) {
                    this.$message.info(datapayCodeIsTrue.data.msg);
                     this.pay_password = '';
                    return
                }
                let infopayCodeIsTrue = datapayCodeIsTrue.data;
                this.payCodeIsTrue = infopayCodeIsTrue.data

                this.popupShow1701238216977 = false;
                this.pay_password = '';
                    this.postWithdrawalFunc()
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
            .withdrawals_flex_7_ijjj{
        background:#fff;width:540rpx;border-radius:16rpx 16rpx 16rpx 16rpx;
        .withdrawals_fd7_0_ijjj{
        line-height:44rpx;font-size:32rpx;font-weight:500;color:#333333;margin:91rpx 0rpx 88rpx 0rpx;
    }    .withdrawals_fd7_1_c0_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor2);padding:0rpx 102rpx 0rpx 103rpx;border-top:1px solid #eee;font-weight:400;
    }    .withdrawals_fd7_1_c1_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 16rpx 0rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor5);border-top:1px solid #eee;border-left:1px solid #eee;padding:0rpx 99rpx 0rpx 100rpx;font-weight:500;
    }}
    .withdrawals_fd6_0_ijjj{
        width:540rpx;border-radius:16rpx 16rpx 16rpx 16rpx;background:#fff;background-size:100% auto !important;padding:40rpx 0rpx 0rpx 0rpx;
        .withdrawals_fd6_0_c0_ijjj{
        font-size:32rpx;font-weight:500;color:rgba(51, 51, 51, 1);margin:0rpx 0rpx 32rpx 0rpx;
    }    .withdrawals_flex_password_active_fd6_0_c1_ijjj{
        width:68rpx;height:68rpx;border:1px solid #409EFF;
    }    .withdrawals_flex_password_noActive_fd6_0_c1_ijjj{
        width:68rpx;height:68rpx;border:1px solid #ccc;
    }    .withdrawals_fd6_0_c2_ijjj{
        border-top:1px solid #eee;
        .withdrawals_fd6_0_c2_c0_ijjj{
        border-radius:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor2);line-height:94rpx;width:269rpx;font-weight:400;border-right:1px solid #eee;
    }    .withdrawals_fd6_0_c2_c1_ijjj{
        border-radius:0rpx 0rpx 16rpx 0rpx;font-size:33rpx;background:#fff;color:var(--benbenFontColor5);width:269rpx;font-weight:500;line-height:94rpx;
    }}}
    .withdrawals_flex_5_ijjj{
        background:#fff;width:540rpx;border-radius:16rpx 16rpx 16rpx 16rpx;
        .withdrawals_fd5_0_ijjj{
        line-height:44rpx;font-size:32rpx;font-weight:500;color:#333333;margin:91rpx 0rpx 88rpx 0rpx;
    }    .withdrawals_fd5_1_c0_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;background:#fff;color:rgba(153, 153, 153, 1);padding:0rpx 102rpx 0rpx 103rpx;border-top:1px solid #eee;font-weight:400;
    }    .withdrawals_fd5_1_c1_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 16rpx 0rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor5);border-top:1px solid #eee;border-left:1px solid #eee;padding:0rpx 102rpx 0rpx 101rpx;font-weight:500;
    }}
    .withdrawals_flex_4_ijjj{
        background:#fff;width:540rpx;border-radius:16rpx 16rpx 16rpx 16rpx;
        .withdrawals_fd4_0_ijjj{
        line-height:44rpx;font-size:32rpx;font-weight:500;color:#333333;margin:91rpx 0rpx 88rpx 0rpx;
    }    .withdrawals_fd4_1_c0_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;background:#fff;color:rgba(153, 153, 153, 1);padding:0rpx 102rpx 0rpx 103rpx;border-top:1px solid #eee;font-weight:400;
    }    .withdrawals_fd4_1_c1_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 16rpx 0rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor5);border-top:1px solid #eee;border-left:1px solid #eee;padding:0rpx 102rpx 0rpx 101rpx;font-weight:500;
    }}
    .withdrawals_flex_3_ijjj{
        background:#fff;width:540rpx;border-radius:16rpx 16rpx 16rpx 16rpx;
        .withdrawals_fd3_0_ijjj{
        line-height:44rpx;font-size:32rpx;font-weight:500;color:#333333;margin:91rpx 0rpx 88rpx 0rpx;
    }    .withdrawals_fd3_1_c0_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;background:#fff;color:rgba(153, 153, 153, 1);padding:0rpx 102rpx 0rpx 103rpx;border-top:1px solid #eee;font-weight:400;
    }    .withdrawals_fd3_1_c1_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 16rpx 0rpx;font-size:32rpx;background:var(--benbenbgColor1);color:var(--benbenFontColor5);border-top:1px solid #eee;border-left:1px solid #eee;padding:0rpx 102rpx 0rpx 101rpx;font-weight:500;
    }}
    .withdrawals_fd2_0_ijjj{
        width:560rpx;background:#fff;background-size:100% auto !important;border-radius:24rpx 24rpx 24rpx 24rpx;padding:28rpx 32rpx 45rpx 32rpx;margin:0rpx 0rpx 40rpx 0rpx;
        .withdrawals_fd2_0_c0_ijjj{
        font-size:36rpx;font-weight:700;color:rgba(51, 51, 51, 1);margin:0rpx 0rpx 32rpx 0rpx;
    }    .withdrawals_fd2_0_c1_ijjj{
        touch-action:none;height:330rpx;width:490rpx;
    }}
    .withdrawals_fd2_1_ijjj{
        width:56rpx;height:56rpx;border-radius:28rpx 28rpx 28rpx 28rpx;
    }
    .withdrawals_flex_1_ijjj{
        padding:0rpx 0rpx 150rpx 0rpx;
        .withdrawals_fd1_0_ijjj{
        padding:32rpx;background:var(--benbenbgColor1);background-size:100% auto !important;
        .withdrawals_fd1_0_c0_ijjj{
        font-size:32rpx;font-weight:700;color:#333333;
    }    .withdrawals_fd1_0_c1_ijjj{
        border-bottom:1px solid #eee;
        .withdrawals_fd1_0_c1_c0_ijjj{
        padding:32rpx 0rpx 32rpx 0rpx;
        .withdrawals_fd1_0_c1_c0_c0_ijjj{
        font-size:56rpx;font-weight:400;color:#333333;
    }    .withdrawals_fd1_0_c1_c0_c1_ijjj{
        padding:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;
    }}    .withdrawals_fd1_0_c1_c1_ijjj{
        font-size:32rpx;font-weight:500;color:var(--benbenFontColor7);
    }}    .withdrawals_fd1_0_c2_ijjj{
        margin:24rpx 0rpx 0rpx 0rpx;
        .withdrawals_fd1_0_c2_c0_ijjj{
        line-height:53rpx;font-size:24rpx;font-weight:400;color:#999999;
    }    .withdrawals_fd1_0_c2_c1_ijjj{
        margin:0rpx 0rpx 0rpx 16rpx;color:rgba(191, 191, 191, 1);font-size:26rpx;
    }}}    .withdrawals_fd1_1_ijjj{
        padding:32rpx 32rpx 0rpx 32rpx;background:var(--benbenbgColor1);background-size:100% auto !important;margin:20rpx 0rpx 0rpx 0rpx;
        .withdrawals_fd1_1_c0_ijjj{
        font-size:32rpx;font-weight:700;color:#333;margin:0rpx 0rpx 8rpx 0rpx;
    }    .withdrawals_fd1_1_c1_ijjj{
        padding:28rpx 0rpx 28rpx 0rpx;border-bottom:1px solid #eee;
        .withdrawals_fd1_1_c1_c0_ijjj{
        width:52rpx;height:52rpx;border-radius:0rpx 0rpx 0rpx 0rpx;margin:0rpx 16rpx 0rpx 0rpx;
    }    .withdrawals_fd1_1_c1_c1_ijjj{
        font-size:28rpx;font-weight:400;color:#333;
    }}}    .withdrawals_fd1_2_ijjj{
        width:750rpx;position:fixed;left:0rpx;bottom:calc(40rpx + var(--benben-window-bottom,0px));
        .withdrawals_fd1_2_c0_ijjj{
        border-radius:40rpx 40rpx 40rpx 40rpx;font-size:32rpx;background:var(--benbenbgColor2);color:#fff;width:686rpx;height:80rpx;line-height:80rpx;font-weight:700;
    }}}
    .withdrawals_fd1_1_c1_c2_ijjj{
        width:36rpx;height:36rpx;margin:0rpx 0rpx 0rpx auto;border-radius:18rpx 18rpx 18rpx 18rpx;
    }
    .withdrawals_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:#fff;background-size:100% auto !important;border-bottom:1px solid #eee;
        .withdrawals_fd0_0_ijjj{
        padding:0rpx 32rpx 0rpx 32rpx;line-height:88rpx;
        .withdrawals_fd0_0_c1_c0_ijjj{
        font-size:36rpx;font-weight:500;color:#333;
    }}}
    .withdrawals_fd0_0_c0_ijjj{
        width:180rpx;
        .withdrawals_fd0_0_c0_c0_ijjj{
        font-size:32rpx;font-weight:500;color:#333;
    }}
    .withdrawals_fd0_0_c2_c0_ijjj{
        font-size:32rpx;font-weight:400;color:#333;
    }}
    ::v-deep .withdrawals_fd6_0_c1_ijjj{
        margin:32rpx 0rpx 32rpx 0rpx;
    }
    ::v-deep .withdrawals_fd2_0_c1_c0_ijjj{
        width:480rpx;
    }
</style>