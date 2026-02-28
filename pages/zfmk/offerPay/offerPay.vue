<template>
    <page-body   >
        <view class="page" >
    <view class="flex align-center benben-position-layout flex offerPay_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex align-center self-center justify-between flex-sub offerPay_fd0_0_ijjj'      >
            <view   class='flex flex-wrap align-center offerPay_fd0_0_c0_ijjj'   @tap.stop="popupShow1679651812141=true"   >
        <image class='offerPay_fd0_0_c0_c0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"281.png"'></image>
</view>
    <view   class='flex flex-wrap align-stretch justify-center flex-sub'      >
        <text class='offerPay_fd0_0_c1_c0_ijjj'  >{{$t('立即支付')}}</text>
</view>
    <view   class='flex flex-wrap align-center offerPay_fd0_0_c0_ijjj'      >
        </view>
</view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>

 <view class="flex flex-direction flex-wrap align-center benben-flex-layout offerPay_flex_1_ijjj"    >
            <view   class='flex flex-wrap align-end offerPay_fd1_0_ijjj'      >
        <text class='offerPay_fd1_0_c0_ijjj'  >￥</text>
<text class=' offerPay_fd1_0_c1_ijjj'   >
    <text class=' offerPay_price1_fd1_0_c1_ijjj' >{{ money | frontPrice }}</text><text class=' offerPay_price2_fd1_0_c1_ijjj' >{{ money | laterPrice }}</text>
</text>
</view>
    <view   class='flex flex-wrap align-center offerPay_fd1_1_ijjj'      >
        <text class='offerPay_fd1_1_c0_ijjj'  >{{$t('支付剩余时间：')}}</text>
<benben-countdown class=' offerPay_fd1_1_c1_ijjj'  :show-day='false'  :count-time="time"  >

<benben-countdown-item date-type="h" class='offerPay_fd1_1_c0_ijjj'  ></benben-countdown-item>

<text class='offerPay_fd1_1_c1_c3_ijjj'  >:</text>

<benben-countdown-item date-type="i" class='offerPay_fd1_1_c0_ijjj'  ></benben-countdown-item>

<text class='offerPay_fd1_1_c1_c3_ijjj'  >:</text>

<benben-countdown-item date-type="s" class='offerPay_fd1_1_c0_ijjj'  ></benben-countdown-item>

<text class='offerPay_fd1_1_c0_ijjj'  ></text>

</benben-countdown>
</view>
</view>
        

<!---flex布局flex布局开始-->
 <view class="flex benben-flex-layout flex-wrap align-center offerPay_flex_2_ijjj"    >
        </view>
        
<!---flex布局flex布局结束-->
<!---flex布局flex布局开始-->
 <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout offerPay_flex_3_ijjj"    >
        <text class='offerPay_fd3_0_ijjj'  >{{$t('选择支付方式')}}</text>
    <benben-select-diy ref="showSelectPopup1687683901811" class-text='flex-direction flex-wrap align-stretch flex'   :items.sync="dataType" v-model="payID" :label.sync="payLable"  default-type="pay_type" default-label="name" :allow-cancel='false' type="radio" :disabled='false'  v-if= "dataType.length!='0'">
    <benben-select-item v-for = '(item,key0) in dataType' :hand-value='item.pay_type' :key='key0'>
        <template #selected>    <view   class='flex align-center flex offerPay_fd3_1_c0_ijjj'      >
        <image class='offerPay_fd3_1_c0_c0_ijjj'  mode="aspectFit"  :src='item.image'></image>
<text class='offerPay_fd3_1_c0_c1_ijjj'  >{{item.name}}</text>
    <view   class='flex flex-wrap align-center'    v-if= " item.pay_type=='balance'"  >
        <text class='offerPay_fd3_1_c0_c1_ijjj'  >{{$t('(可用余额￥')}}</text>
<text class='offerPay_fd3_1_c0_c1_ijjj'  >{{dataMessage.user_money}}</text>
<text class='offerPay_fd3_1_c0_c1_ijjj'  >)</text>
</view>
<image class='offerPay_fd3_1_c0_c3_ijjj'  mode="aspectFit"  :src='STATIC_URL+"166.png"'></image>
</view>
</template><template #no-selected>    <view   class='flex align-center flex offerPay_fd3_1_c0_ijjj'      >
        <image class='offerPay_fd3_1_c0_c0_ijjj'  mode="aspectFit"  :src='item.image'></image>
<text class='offerPay_fd3_1_c0_c1_ijjj'  >{{item.name}}</text>
    <view   class='flex flex-wrap align-center'    v-if= " item.pay_type=='balance'"  >
        <text class='offerPay_fd3_1_c0_c1_ijjj'  >{{$t('(可用余额￥')}}</text>
<text class='offerPay_fd3_1_c0_c1_ijjj'  >{{dataMessage.user_money}}</text>
<text class='offerPay_fd3_1_c0_c1_ijjj'  >)</text>
</view>
<image class='offerPay_fd3_1_c1_c3_ijjj'  mode="aspectFit"  :src='STATIC_URL+"82.png"'></image>
</view>
</template></benben-select-item></benben-select-diy>
<button class='offerPay_fd3_2_ijjj'  @tap.stop="immediatePaymentFunc()"  >{{$t('立即支付')}}</button>
</view>
        
<!---flex布局flex布局结束-->
<benben-popup v-model="popupShow1679651812141" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---flex布局flex布局开始-->
 <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout offerPay_flex_4_ijjj"    >
            <view   class='flex flex-direction flex-wrap align-stretch offerPay_fd4_0_ijjj'      >
            <view   class='flex flex-direction flex-wrap align-center offerPay_fd4_0_c0_ijjj'      >
        <text class='offerPay_fd4_0_c0_c0_ijjj'  >{{$t('确认要离开收银台？')}}</text>
    <view   class='flex flex-wrap align-center'      >
            <view   class='offerPay_fd4_0_c0_c1_c0_ijjj'      >
        <text   >{{$t('您的订单在')}}</text>
<benben-countdown class=' offerPay_fd4_0_c0_c1_c0_c1_ijjj'  :show-day='false' :time-type='false'  :count-time="time"  >

<benben-countdown-item date-type="h"   ></benben-countdown-item>

<text   >:</text>

<benben-countdown-item date-type="i"   ></benben-countdown-item>

<text   >:</text>

<benben-countdown-item date-type="s"   ></benben-countdown-item>

<text   ></text>

</benben-countdown>
<text   >{{$t('内未支付将被取消，请尽快完成支付')}}</text>
</view>
</view>
</view>
    <view   class='flex flex-wrap align-center'      >
        <button class='flex-sub offerPay_fd4_0_c1_c0_ijjj'  @tap.stop="popupShow1679651812141=false"  >{{$t('继续支付')}}</button>
<button class='flex-sub offerPay_fd4_0_c1_c1_ijjj'  @tap.stop="returntoOrderDetailsFunc()"  >{{$t('确认离开')}}</button>
</view>
</view>
</view>
        
<!---flex布局flex布局结束-->
    
</benben-popup>
<benben-popup v-model="popupShow1687342431187" :mask="true" :mask-close-able="true"  mode='center'  >
    <!---基础弹窗flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center offerPay_flex_5_ijjj"    >
        <text class='offerPay_fd5_0_ijjj'  >{{$t('是否前往设置支付密码？')}}</text>
    <view   class='flex align-center'      >
        <button class='offerPay_fd5_1_c0_ijjj'  @tap.stop="popupShow1687342431187=false"  >{{$t('取消')}}</button>
<button class='offerPay_fd5_1_c1_ijjj'  @tap.stop="gopswdFunc()"  >{{$t('确定')}}</button>
</view>
</view>
        
<!---基础弹窗flex布局结束-->
    
</benben-popup>
<benben-popup v-model="popupShow1685686587824" :mask="true" :mask-close-able="true"  mode='center'  >
    
 <view class="flex benben-flex-layout flex-wrap align-center"    >
            <view   class='flex flex-direction flex-wrap align-center offerPay_fd6_0_ijjj'      >
        <text class='offerPay_fd6_0_c0_ijjj'  >{{$t('请输入密码')}}</text>
<benben-digital-password  :box-num='6' mode='password' class-text="flex flex align-center justify-center offerPay_fd6_0_c1_ijjj"  v-model="pay_password" :init-open.sync="xianshi">
<template #default="{ content, active, index }">
<view :key="index" v-if="active" class="flex align-center justify-center active-digital-password offerPay_flex_password_active_fd6_0_c1_ijjj" >
  {{ content }}
</view>
<view :key="index" v-else class="flex align-center justify-center offerPay_flex_password_noActive_fd6_0_c1_ijjj" >
  {{ content }}
</view>
</template>
</benben-digital-password>
    <view   class='flex align-stretch offerPay_fd6_0_c2_ijjj'      >
        <button class='offerPay_fd6_0_c2_c0_ijjj'  @tap.stop="closePopupFunc()"  >{{$t('取消')}}</button>
<button class='offerPay_fd6_0_c2_c1_ijjj'  @tap.stop="balancepayFunc()"  >{{$t('确定')}}</button>
</view>
</view>
</view>
        

    
</benben-popup>
    
    
        </view>
    </page-body>
</template>
<script>
    import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        
        
        data(){
			return {"popupShow1685686587824":false,"popupShow1687342431187":false,"popupShow1679651812141":false,"payID":"wxpay","payLable":"微信支付","pay_password":"",/** dataMessage【个人信息（金额）】
*   follow_count【关注的店铺数量】
*   is_pay_password【是否设置支付密码 1 已设置 0 未设置】
*   nickname【昵称】
*   certified【实名认证状态 -1 未进行认证 1 待审核 2 审核通过 3 已拒绝】
*   total_money【会员总金额】
*   browse_count【足迹数量】
*   collection_count【收藏数量】
*   _mobile【手机号不带*号】
*   score【积分余额】
*   total_consumption_money【总消费金额】
*   freeze_money【会员冻结金额】
*   user_money【会员余额】
*   gender【性别 1 男 2 女】
*   birthday【生日】
*   email【邮箱】
*   account【登录账号】
*   avatar【头像】
*   real_name【真实姓名】
*   mobile【手机号带*号】
*   userlevel_id【会员级别】
*   id【会员ID】
*   tags【标签】
*   hobby【爱好】
*   address_code【地址编码】
*   address【地址】
*   invite_code【邀请码】 **/ "dataMessage":{"invite_code":"","address":"","address_code":"","hobby":"","tags":"","id":0,"userlevel_id":0,"mobile":"","real_name":"","avatar":"","account":"","email":"","birthday":"","gender":"","create_time":"","user_money":"","freeze_money":"","total_consumption_money":"","score":"","_mobile":"","coupon":0,"collection_count":0,"browse_count":0,"total_money":0,"certified":0,"nickname":"","is_pay_password":0,"follow_count":0},/** dataType【支付方式】 **/ "dataType":[],"typeUrl":{"wxpay":"https://zhongben-crm.oss-cn-zhangjiakou.aliyuncs.com/uploads/images/20221201/33830ae4892cd61a91208d43cbc103d3.png","balance":"https://oss.tiantianhuoke.com/images/168371455948373.png","alipay":"https://zhongben-crm.oss-cn-zhangjiakou.aliyuncs.com/uploads/images/20221201/33830ae4892cd61a91208d43cbc103d3.png"},/** shifoupwsd【是否设置支付密码】
*   falg【是否已设置支付密码0 未设置 1 已设置】 **/ "shifoupwsd":{"falg":0},"xianshi":true,/** datashifoucom【支付密码是否正确】
*   falg【是否已设置支付密码0 未设置 1 已设置】 **/ "datashifoucom":{"falg":0},/** pay_status【支付状态】
*   goods_total【商品总额】
*   receive_surplus_time【订单待收货剩余时间】
*   balance_payment_etime【尾款支付时间2】
*   balance_payment_stime【尾款支付时间1】
*   cancel_surplus_second【订单待付款剩余时间：】
*   real_money【实付金额】
*   group_user【拼团人员列表】
*   group_info【拼团活动信息】
*   status_txt【状态说明】
*   join_number【拼团总人数【可参加】】
*   group_members_nums【还差几人拼成】
*   activity_status【活动状态: 0 待成团 1 拼团成功 2 拼团失败】
*   join_timeout【拼团结束倒计时(秒)】
*   discount_str【折扣说明】
*   is_multiple_package【是否多包裹，如果多包裹查看物流需要先调用包裹列表接口】
*   btn_list【按钮状态】
*   pay_balance【支付尾款】
*   delete_order【删除订单】
*   evaluate【评价】
*   confirm_receive【确认收货】
*   view_logistics【查看物流】
*   apply_refund【申请售后】
*   view_invoice【查看发票】
*   apply_invoice【申请发票】
*   remind_already【已提醒】
*   remind_send【提醒发货】
*   go_pay【去付款】
*   cancel_order【取消订单】
*   shop_info【店铺信息】
*   store_logo_id【商家logo图片ID】
*   store_logo【商家Logo】
*   store_name【商家名称】
*   aid【商家ID】
*   order_goods_list【订单商品】
*   order_info【订单信息】
*   pickup_img【核销码图片】
*   pickup_code【核销码】
*   express_price【运费】
*   label_name【收货地址标签】
*   sex【收货人性别】
*   district【收货区】
*   city【收货市】
*   province【收货省】
*   remark【订单备注】
*   receiver_name【收货人】
*   receiver_address【收货地址】
*   receiver_mobile【收货电话】
*   pay_type_str【支付方式说明】
*   status【状态;-1:取消;0:待付款;1:已付款;2:已发货;3:已完成;4:已评价 5:售后中  6:已结束(订单所有商品已售后完成)   7:预售待付尾款   预售尾款超时(订单取消)】
*   pay_type【支付方式】
*   create_time【下单时间】
*   discount_money【会员优惠金额】
*   pay_time【支付时间】
*   receive_time【收货时间】
*   send_time【发货时间】
*   coupon_money【平台优惠券金额】
*   coupon_id【平台优惠券ID】
*   payable_money【应付金额】
*   order_money【订单金额】
*   order_sn【订单编号】
*   aid【订单ID】 **/ "dataDetail":{"aid":"","order_sn":"","order_money":"","payable_money":"","coupon_id":"","coupon_money":"","send_time":"","receive_time":"","pay_time":"","discount_money":"","create_time":"","pay_type":"","status":"","pay_type_str":"","order_info":{"receiver_mobile":"","receiver_address":"","receiver_name":"","remark":"","province":"","city":"","district":"","sex":"","label_name":"","express_price":"","pickup_code":"","pickup_img":""},"order_goods_list":[],"shop_info":{"aid":0,"store_name":"","store_logo":"","store_logo_id":0},"btn_list":{"cancel_order":"","go_pay":"","remind_send":"","remind_already":"","apply_invoice":"","view_invoice":"","apply_refund":"","view_logistics":"","confirm_receive":"","evaluate":"","delete_order":"","pay_balance":""},"is_multiple_package":0,"order_type":"","advance_sn":"","usermerchant_id":"","discount_str":"","surplus_receive_time":"","group_info":{"join_timeout":"","activity_status":0,"group_members_nums":0,"join_number":0,"status_txt":""},"group_user":[],"real_money":"","cancel_surplus_second":0,"balance_payment_stime":"","balance_payment_etime":"","receive_surplus_time":"","goods_total":"","pay_status":""},/** goods_money【商品总额】
*   goods_integral【积分商品信息】
*   order_address【收货地址信息】
*   label_name【标签】
*   sex【性别】
*   district【区】
*   city【市】
*   province【省】
*   express_price【运费】
*   remark【备注信息】
*   receiver_name【姓名】
*   receiver_address【详细地址】
*   receiver_mobile【手机号】
*   address_id【地址id】
*   is_remind【提醒发货信息】
*   hour【发货提醒过期时间(小时)】
*   info【是否能提醒发货:0 是 1 否】
*   cancel_time【付款倒计时(秒)】
*   pay_time【支付时间】
*   integral_reduce【订单总积分】
*   pay_type【支付方式】
*   create_time【兑换时间】
*   real_money【订单实际支付价格】
*   payable_money【	订单总价格】
*   pay_status【支付状态: 0 未支付 1 已支付】
*   status【	状态: 0 待付款 1待发货 2待收货 3 待评价 4 已完成 -1或-2:已取消】
*   order_type【4 积分订单】
*   order_sn【订单编号】
*   user_id【用户id】
*   aid【订单id】 **/ "integralDetail":{"aid":"","user_id":"","order_sn":"","order_type":"","status":"","pay_status":"","payable_money":"","real_money":"","create_time":"","pay_type":"","integral_reduce":"","pay_time":"","cancel_time":"","is_remind":{"info":"","hour":""},"order_address":{"address_id":"","receiver_mobile":"","receiver_address":"","receiver_name":"","remark":"","express_price":"","province":"","city":"","district":"","sex":"","label_name":""},"goods_integral":[],"goods_money":""},"order_sn":"VIP250620160029784644","money":"100","time":"4000","order_type":"3"};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            let {order_sn,money,time,order_type}=options
if (order_sn !== undefined) this.order_sn = order_sn
if (money !== undefined) this.money = money
if (time !== undefined) this.time = time
if (order_type !== undefined) this.order_type = order_type
this.getMessageFunc()
this.getTypeFunc()
		},
        onUnload() {
                
        },
		onReady(){
            
		},
		onShow(){
            this.getpswdFunc()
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
            
            
                            //返回到订单详情
                 returntoOrderDetailsFunc(){
                        this.popupShow1679651812141 = false;
            this.$urouter.navigateBack(1);
                },
                //立即支付
                 immediatePaymentFunc(){
                                if(!validate(this.payID,'require')){
                 this.$message.info(this.$t('请选择支付方式'));
                 return false;
            }
    if( this.payID=='balance'){
            if( this.shifoupwsd.falg==0){
            this.popupShow1687342431187 = true;
    }
    else{
            if (+this.dataMessage.user_money < this.money) {
                    this.$message.info('余额不足');
                    return
                }
    this.popupShow1685686587824 = true;
    }
    }
    else if( this.payID=='wxpay'){
                            this.getbr45cc07566415Func()
    }
                },
                //获取个人信息（金额）
                async getMessageFunc(){
                        //请求方法
    //数据验证
    
    
  let datadataMessage = await this.$api.get(global.apiUrls.post5c78c4772da97, {
    
  });
  
  if (datadataMessage.data.code != 1) {
    this.$message.info(datadataMessage.data.msg);
    return
  } 
  let infodataMessage = datadataMessage.data;
  this.dataMessage = infodataMessage.data
  
                },
                //获取支付方式
                async getTypeFunc(){
                        //请求方法
    //数据验证
    
    
  let datadataType = await this.$api.get(global.apiUrls.post64424fe115688, {
    
  });
  
  if (datadataType.data.code != 1) {
    this.$message.info(datadataType.data.msg);
    return
  } 
  let infodataType = datadataType.data;
  this.dataType = infodataType.data
  
                },
                //是否设置支付密码
                async getpswdFunc(){
                        //请求方法
    //数据验证
    
    
  let datashifoupwsd = await this.$api.post(global.apiUrls.post5f64a4d364b44, {
    
  });
  
  if (datashifoupwsd.data.code != 1) {
    this.$message.info(datashifoupwsd.data.msg);
    return
  } 
  let infoshifoupwsd = datashifoupwsd.data;
  this.shifoupwsd = infoshifoupwsd.data
  
                },
                //跳转设置支付密码
                 gopswdFunc(){
                        this.popupShow1687342431187 = false;
                },
                //余额支付
                async balancepayFunc(){
                                if(!validate(this.pay_password,'require')){
                 this.$message.info(this.$t('请输入支付密码'));
                 return false;
            }
    //请求方法
    //数据验证
    
    
  let datadatashifoucom = await this.$api.post(global.apiUrls.post5f64a4d364b44, {
    pay_password:this.pay_password
  });
  
  if (datadatashifoucom.data.code != 1) {
    this.$message.info(datadatashifoucom.data.msg);
    return
  } 
  let infodatashifoucom = datadatashifoucom.data;
  this.datashifoucom = infodatashifoucom.data
  
    //请求方法
    //数据验证
    
    
  let data641ea9f00a6ae = await this.$api.dbPost(global.apiUrls.post641ea9f00a6ae, {
    order_sn:this.order_sn,pay_password:this.pay_password
  });
  if(!data641ea9f00a6ae) return
  if (data641ea9f00a6ae.data.code != 1) {
    this.$message.info(data641ea9f00a6ae.data.msg);
    return
  } 
  let info641ea9f00a6ae = data641ea9f00a6ae.data;
  
  
    this.popupShow1685686587824 = false;
    if( this.order_type!='4'){
                        uni.$emit('shenqingchengg',this.payID)
    }
    else{
                        uni.$emit('upjflist',this.payID)
    }
                },
                //获取订单详情
                async getDetailFunc(){
                        if( this.order_type=='3'){
            //请求方法
    //数据验证
    
    
  let datadataDetail = await this.$api.post(global.apiUrls.post62c92b9d5ada3, {
    order_sn:this.order_sn,order_type:'3'
  });
  
  if (datadataDetail.data.code != 1) {
    this.$message.info(datadataDetail.data.msg);
    return
  } 
  let infodataDetail = datadataDetail.data;
  this.dataDetail = infodataDetail.data
  
    this.money = this.dataDetail.payable_money
this.time = this.dataDetail.cancel_surplus_second
    }
                },
                //获取积分详情
                async getintegralDetailFunc(){
                        if( this.order_type=='4'){
            //请求方法
    //数据验证
    
    
  let dataintegralDetail = await this.$api.post(global.apiUrls.post6415509c196eb, {
    order_sn:this.order_sn
  });
  
  if (dataintegralDetail.data.code != 1) {
    this.$message.info(dataintegralDetail.data.msg);
    return
  } 
  let infointegralDetail = dataintegralDetail.data;
  this.integralDetail = infointegralDetail.data
  
    this.money = this.integralDetail.goods_money
this.time = this.integralDetail.cancel_time
    }
                },
                //关闭弹窗
                 closePopupFunc(){
                       this.pay_password = '';
    this.popupShow1685686587824 = false;
                },
                //订单-获取微信支付参数
                async getbr45cc07566415Func(){
                        //请求方法
    //数据验证
    
    
  let data645cc07566415 = await this.$api.dbPost(global.apiUrls.post645cc07566415, {
    order_sn:this.order_sn,wxpaytype:'minipay'
  });
  if(!data645cc07566415) return
  if (data645cc07566415.data.code != 1) {
    this.$message.info(data645cc07566415.data.msg);
    return
  } 
  let info645cc07566415 = data645cc07566415.data;
  
  
    this.$urouter.redirectTo(`/pages/zfmk/resultPayment/resultPayment?order_sn=${this.order_sn}`);
                }
		}
    };
</script> 
<style lang="scss" scoped>
           .page{
            width: 100vw;
            overflow-x: hidden;
            min-height: calc(100vh - var(--benben-window-bottom,0px));
            background:#FFFFFF;background-size: 100% auto;
            .offerPay_fd6_0_ijjj{
        width:540rpx;border-radius:16rpx 16rpx 16rpx 16rpx;background:#fff;background-size:100% auto !important;padding:40rpx 0rpx 0rpx 0rpx;
        .offerPay_fd6_0_c0_ijjj{
        font-size:32rpx;font-weight:500;color:rgba(51, 51, 51, 1);margin:0rpx 0rpx 32rpx 0rpx;
    }    .offerPay_flex_password_active_fd6_0_c1_ijjj{
        width:68rpx;height:68rpx;border:1px solid #409EFF;
    }    .offerPay_flex_password_noActive_fd6_0_c1_ijjj{
        width:68rpx;height:68rpx;border:1px solid #ccc;
    }    .offerPay_fd6_0_c2_ijjj{
        border-top:1px solid #eee;
        .offerPay_fd6_0_c2_c0_ijjj{
        border-radius:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor2);line-height:94rpx;width:269rpx;font-weight:400;border-right:1px solid #eee;
    }    .offerPay_fd6_0_c2_c1_ijjj{
        border-radius:0rpx 0rpx 16rpx 0rpx;font-size:33rpx;background:#fff;color:var(--benbenFontColor5);width:269rpx;font-weight:500;line-height:94rpx;
    }}}
    .offerPay_flex_5_ijjj{
        background:#fff;width:540rpx;border-radius:16rpx 16rpx 16rpx 16rpx;
        .offerPay_fd5_0_ijjj{
        line-height:44rpx;font-size:32rpx;font-weight:500;color:#333333;margin:91rpx 0rpx 88rpx 0rpx;
    }    .offerPay_fd5_1_c0_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 0rpx 16rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor2);padding:0rpx 102rpx 0rpx 103rpx;border-top:1px solid #eee;font-weight:400;
    }    .offerPay_fd5_1_c1_ijjj{
        line-height:94rpx;border-radius:0rpx 0rpx 16rpx 0rpx;font-size:32rpx;background:#fff;color:var(--benbenFontColor5);border-top:1px solid #eee;border-left:1px solid #eee;padding:0rpx 100rpx 0rpx 100rpx;font-weight:500;
    }}
    .offerPay_flex_4_ijjj{
        width:540rpx;
        .offerPay_fd4_0_ijjj{
        border-radius:16rpx 16rpx 16rpx 16rpx;background:#FFFFFF;
        .offerPay_fd4_0_c0_ijjj{
        padding:40rpx 30rpx 32rpx 30rpx;border-radius:16rpx 16rpx 0rpx 0rpx;border-bottom:1px solid rgba(238, 238, 238, 1);
        .offerPay_fd4_0_c0_c0_ijjj{
        color:#333333;font-size:32rpx;font-weight:500;line-height:45rpx;margin:0rpx 0rpx 40rpx 0rpx;
    }    .offerPay_fd4_0_c0_c1_c0_ijjj{
        text-align:center;
        .offerPay_fd4_0_c0_c1_c0_c1_ijjj{
        background:#FFFFFF;
    }}}    .offerPay_fd4_0_c1_c0_ijjj{
        font-size:32rpx;background:#fff;color:var(--benbenFontColor2);border-radius:0rpx 0rpx 0rpx 16rpx;height:110rpx;line-height:110rpx;border-right:1px solid rgba(238, 238, 238, 1);
    }    .offerPay_fd4_0_c1_c1_ijjj{
        font-size:32rpx;background:#fff;color:var(--benbenFontColor5);border-radius:0rpx 0rpx 16rpx 0rpx;height:110rpx;line-height:110rpx;
    }}}
    .offerPay_flex_3_ijjj{
        background:#fff;background-size:100% auto !important;padding:0rpx 32rpx 12rpx 32rpx;margin:0rpx 0rpx 120rpx 0rpx;
        .offerPay_fd3_0_ijjj{
        font-size:32rpx;font-weight:500;color:#333333;padding:32rpx 0rpx 32rpx 0rpx;border-bottom:1px solid #eee;line-height:40rpx;
    }    .offerPay_fd3_2_ijjj{
        border-radius:44rpx 44rpx 44rpx 44rpx;font-size:32rpx;background:#8262F6;color:#fff;width:686rpx;height:88rpx;line-height:88rpx;position:fixed;bottom:calc(32rpx + var(--benben-window-bottom,0px));
    }}
    .offerPay_fd3_1_c0_ijjj{
        padding:32rpx 0rpx 32rpx 0rpx;
        .offerPay_fd3_1_c0_c3_ijjj{
        width:36rpx;height:36rpx;border-radius:18rpx 18rpx 18rpx 18rpx;margin:0rpx 0rpx 0rpx auto;
    }}
    .offerPay_fd3_1_c0_c0_ijjj{
        width:56rpx;height:56rpx;border-radius:26rpx 26rpx 26rpx 26rpx;margin:0rpx 24rpx 0rpx 0rpx;
    }
    .offerPay_fd3_1_c0_c1_ijjj{
        font-size:32rpx;font-weight:400;color:#333333;line-height:45rpx;
    }
    .offerPay_fd3_1_c1_c3_ijjj{
        width:37rpx;height:37rpx;border-radius:18rpx 18rpx 18rpx 18rpx;margin:0rpx 0rpx 0rpx auto;
    }
    .offerPay_flex_2_ijjj{
        height:20rpx;background:#F6F6F6;background-size:100% auto !important;
    }
    .offerPay_flex_1_ijjj{
        background:#fff;background-size:100% auto !important;
        .offerPay_fd1_0_ijjj{
        margin:66rpx 0rpx 24rpx 0rpx;
        .offerPay_fd1_0_c0_ijjj{
        font-size:32rpx;font-weight:700;color:rgba(218, 55, 44, 1);line-height:100rpx;
    }    .offerPay_fd1_0_c1_ijjj{
        color:#DA372C;font-weight:700;line-height:94rpx;font-size:32rpx;
        .offerPay_price1_fd1_0_c1_ijjj{
        line-height:36rpx;font-size:64rpx;font-weight:700;color:rgba(218, 55, 44, 1);
    }    .offerPay_price2_fd1_0_c1_ijjj{
        font-size:32rpx;color:rgba(218, 55, 44, 1);
    }}}    .offerPay_fd1_1_ijjj{
        margin:0rpx 0rpx 56rpx 0rpx;
        .offerPay_fd1_1_c1_ijjj{
        background:#FFFFFF;
    }}}
    .offerPay_fd1_1_c0_ijjj{
        line-height:40rpx;font-size:28rpx;font-weight:400;color:rgba(153, 153, 153, 1);
    }
    .offerPay_fd1_1_c1_c3_ijjj{
        line-height:40rpx;font-size:28rpx;font-weight:400;color:#666666;
    }
    .offerPay_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:#fff;background-size:100% auto !important;
        .offerPay_fd0_0_ijjj{
        margin:0rpx 32rpx 0rpx 32rpx;
        .offerPay_fd0_0_c1_c0_ijjj{
        font-size:36rpx;font-weight:500;color:#333;line-height:88rpx;
    }}}
    .offerPay_fd0_0_c0_ijjj{
        width:100rpx;height:88rpx;
        .offerPay_fd0_0_c0_c0_ijjj{
        width:36rpx;height:36rpx;
    }}}
    ::v-deep .offerPay_fd6_0_c1_ijjj{
        margin:32rpx 0rpx 32rpx 0rpx;
    }
</style>