let translationCount

translation.addEventListener('click', function(){
    
    languageDetect == 0 ? translationCount = 1 : translationCount = 0

    localStorage.setItem('languageDetect', translationCount)

    location.reload()

})

if(languageDetect == 1){

    html.lang = "zh-CN"

    TopBarTEXT[0].textContent = "联系我们"
    TopBarTEXT[1].textContent = "注册成为 Trendy Q 会员，享受马来西亚境内免费送货"
    TopBarTEXT[2].textContent = "账户"
    NavBarTEXT[0].textContent = "主页"
    NavBarTEXT[1].textContent = "公司简介" 
    NavBarTEXT[2].textContent = "产品"
    DropDownTEXT[0].textContent = "主页"
    DropDownTEXT[1].textContent = "公司简介"
    DropDownTEXT[2].textContent = "产品"
    MissionH1TEXT.textContent = "赋能您的健康之旅"
    TopicH2TEXT.textContent = "在这里开始您的非凡健康之旅"
    TopicPTEXT[0].textContent = "由我们致力于赋能您的日常生活驱动"
    TopicPTEXT[1].textContent = "我们提供独一无二的产品，助您发挥全部潜力"
    TopicPTEXT[2].textContent = "我们的产品致力于让您以最高质量体验每一天"
    
    for(let i = 0; i < DiscoverTEXT.length; i++)
        DiscoverTEXT[i].textContent = "探索更多"

    TopPickTitleTEXT.textContent = "客户的精选推荐"
    TopPickBtnTEXT.textContent = "立即购买"
    TopPickPhoneTitleTEXT.textContent = "客户的精选推荐"
    TopPickPhoneBtnTEXT.textContent - "立即购买"
    MemberTEXT[0].textContent = "成为我们的会员"
    MemberTEXT[1].textContent = "享受免费送货"
    MemberTEXT[2].textContent = "立即免费注册"
    ExclusiveTitleTEXT.textContent = "Trendy Q 会员专享"
    ExclusiveDefineTEXT[0].textContent = "终身"
    ExclusiveDefineTEXT[1].textContent = "会员"
    ExclusiveDefineTEXT[2].textContent = "免费"
    ExclusiveDefineTEXT[3].textContent = "送货"
    ExclusiveDefineTEXT[4].textContent = "独家"
    ExclusiveDefineTEXT[5].textContent = "优惠"
    ExclusiveDefineTEXT[6].textContent = "信息"
    ExclusiveDefineTEXT[7].textContent = "更新"
    SummaryQRTEXT[0].textContent = "与我们交谈很容易"
    SummaryQRTEXT[1].textContent = "通过 WhatsApp 联系我们"
    SummaryTitlesTEXT[0].textContent = "关于 Trendy Q"
    SummaryTitlesTEXT[1].textContent = "我们的产品"
    SummaryTitlesTEXT[2].textContent = "联系我们"
    SummaryTitlesTEXT[3].textContent = "信息"
    SummaryLinksTEXT[0].textContent = "公司简介"
    SummaryLinksTEXT[1].textContent = "产品"
    SummaryLinksTEXT[2].textContent = "联系我们"
    SummaryLinksTEXT[3].textContent = "条款和条件"
    SummaryLinksTEXT[4].textContent = "隐私政策"
    SummaryLinksTEXT[5].textContent = "退款政策"
    FooterTEXT[0].textContent = "客户服务时间"
    FooterTEXT[1].textContent = "周一至周五，上午10:00 - 下午6:00"
    FooterTEXT[2].textContent = "周六，上午10:00 - 下午1:30"
    FooterTEXT[3].textContent = "关注我们"

    body.style.fontFamily = '"Noto Serif SC", serif'

    

}


