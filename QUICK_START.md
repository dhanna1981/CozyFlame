# CozyFlame Quick Start Guide 🚀
**Goal**: $1M profit by Christmas | **Status**: Ready to launch | **Days**: 64

---

## ⚡ IMMEDIATE ACTIONS (TODAY)

### 1. Set Up Meta Ads (4 hours)
```
1. Go to business.facebook.com
2. Create Business Manager account
3. Add ad account + payment method
4. Install Meta Pixel:
   - Copy Pixel ID to .env: NEXT_PUBLIC_META_PIXEL_ID=xxxxx
5. Verify pixel firing: Use Meta Pixel Helper extension
```

### 2. Create Ad Creatives (6 hours)
**3 Static Images Needed (1080x1080)**:
- Product hero: Diffuser with flame effect
- Lifestyle: Cozy bedroom setup
- Bundle comparison: Value props side-by-side

**Quick DIY Option**:
- Use Canva (canva.com/create/instagram-posts)
- Download product images from seed.json URLs
- Templates: Search "product photography" or "instagram ad"
- Export as PNG, 1080x1080

### 3. Launch $500/day Campaign (2 hours)
```
Campaign Structure:
├─ Campaign: CozyFlame - Cold Traffic ($500/day)
   ├─ Ad Set 1: Interests - Home Decor ($167/day)
   │  ├─ Ad 1: Hero Product Image
   │  ├─ Ad 2: Lifestyle Image
   │  └─ Ad 3: Bundle Comparison
   ├─ Ad Set 2: Interests - Essential Oils ($167/day)
   │  └─ (Same 3 ads)
   └─ Ad Set 3: Interests - Wellness ($167/day)
      └─ (Same 3 ads)

Targeting:
- Age: 25-55
- Gender: All
- Interests: Home decor, essential oils, aromatherapy, wellness, cozy living
- Placements: Automatic (Instagram + Facebook Feed)
```

---

## 📊 MONITOR DASHBOARD DAILY

### Access Metrics
```bash
http://localhost:3000/metrics
```

### Key Numbers to Watch
| Metric | Target | Action If Below |
|--------|--------|-----------------|
| ROAS | ≥3.0x | Pause & optimize creative |
| CAC | ≤$20 | Improve conversion rate |
| Daily Profit | $15,625 | Increase ad spend if ROAS good |
| AOV | ≥$60 | Push bundles harder |
| Cart Recovery | ≥15% | Check email flow |

---

## 🎯 WEEK 1 CHECKLIST

### Monday (Today - Oct 22)
- [ ] Create Meta Business Manager
- [ ] Design 3 ad images in Canva
- [ ] Set up ad account + payment
- [ ] Install & verify Meta Pixel

### Tuesday (Oct 23)
- [ ] Launch $500/day campaign (9 ad sets)
- [ ] Monitor ROAS hourly
- [ ] Order 10 supplier samples ($150)
- [ ] Set up Google Analytics 4

### Wednesday (Oct 24)
- [ ] Check metrics dashboard
- [ ] Pause underperforming ads (ROAS <2.5x)
- [ ] Scale winning ads (ROAS >4x)
- [ ] Start influencer list (find 5)

### Thursday (Oct 25)
- [ ] Process abandoned cart reminders
- [ ] Create 3 new ad variants
- [ ] Send influencer outreach (5 contacts)
- [ ] Order inventory (100 units)

### Friday (Oct 26)
- [ ] Review week 1 performance
- [ ] Test new ad creatives
- [ ] Update underperforming audiences
- [ ] Continue influencer outreach (5 more)

### Saturday-Sunday (Oct 27-28)
- [ ] Monitor weekend sales
- [ ] Respond to customer inquiries
- [ ] Prepare Week 2 strategy
- [ ] Review supplier samples (if arrived)

---

## 📞 TROUBLESHOOTING

### "My ads aren't converting"
**Check**:
1. Is Meta Pixel firing? (Use Pixel Helper)
2. Is ROAS <2.0x? Pause and change creative
3. Is CTR <1%? Change image/copy
4. Is AOV <$50? Push bundles harder in ad copy

**Fix**:
- Update ad creative with more urgency
- Add "Limited Time: Save $10" to copy
- Test different audiences
- Add countdown timer to landing page

### "Abandoned cart emails not sending"
**Check**:
1. Did user subscribe via hero? (Email in localStorage)
2. Did they add items to cart?
3. Check `/api/abandoned-cart` for tracked cart
4. Email service connected? (SendGrid/Mailgun)

**Fix**:
- Test flow manually with your email
- Check browser console for errors
- Verify localStorage has `cozyflame_email`
- Set up email service (currently logs to console)

### "Metrics dashboard shows $0"
**Normal** - You haven't made sales yet!

**To Test**:
1. Manually create test order in `data/orders.json`:
```json
{
  "orders": [{
    "orderId": "test-001",
    "totalCents": 5999,
    "items": [{"productId": "prod-bundle-starter"}],
    "createdAt": "2025-10-22T12:00:00Z"
  }]
}
```
2. Refresh `/metrics` page
3. Should show $59.99 revenue, $35.99 profit

---

## 💰 BUDGET TRACKER

### Week 1 Expenses
| Item | Cost | Status |
|------|------|--------|
| Meta Ads | $3,500 | 🔴 Pending |
| Supplier Samples | $150 | 🔴 Pending |
| Email Service | $20 | 🟡 Optional |
| **Total** | **$3,670** | |

### Expected Week 1 Returns
| Metric | Estimate |
|--------|----------|
| Orders | 140 (20/day avg) |
| Revenue | $8,400 ($60 AOV) |
| Profit | $5,040 (60% margin) |
| **ROI** | **1.4x** (if hit targets) |

---

## 🎓 LEARNING RESOURCES

### Meta Ads
- [Meta Business Suite](https://business.facebook.com)
- [Ads Manager Guide](https://www.facebook.com/business/help/200000840044554)
- [Pixel Setup](https://www.facebook.com/business/help/952192354843755)

### Ad Creative Inspiration
- [Meta Ad Library](https://www.facebook.com/ads/library) - Search "essential oil diffuser"
- [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter)
- Pinterest: Search "cozy home aesthetic"

### Email Marketing
- [SendGrid Docs](https://docs.sendgrid.com)
- [Mailgun Guide](https://documentation.mailgun.com)
- [Resend](https://resend.com/docs)

---

## 🚨 DECISION GATES

### Day 3 (Oct 25)
**Check**: Is ROAS ≥2.0x?
- ✅ Yes → Continue, add $100/day budget
- ❌ No → Pause, redesign ads, retry

### Day 7 (Oct 29)
**Check**: Is ROAS ≥3.0x?
- ✅ Yes → Scale to Phase 2 ($1k/day)
- ❌ No → Optimize 3 more days, then decide

### Day 14 (Nov 5)
**Check**: Have $10k+ profit?
- ✅ Yes → Scale to $3k/day, launch Google Ads
- ❌ No → Pivot to organic (influencers + SEO)

### Day 28 (Nov 19)
**Check**: Have $50k+ profit?
- ✅ Yes → Prepare Black Friday surge
- ❌ No → Reduce budget 50%, focus retention

---

## 📈 SUCCESS MILESTONES

| Date | Target | Milestone |
|------|--------|-----------|
| Oct 29 | $5k profit | Phase 1 complete ✓ |
| Nov 5 | $10k profit | Scale to Phase 2 |
| Nov 19 | $50k profit | Black Friday prep |
| Nov 29 | $200k profit | Post-BF checkpoint |
| Dec 10 | $500k profit | Final push begins |
| Dec 25 | **$1M profit** | **🎄 GOAL!** |

---

## 🎯 YOUR DAILY ROUTINE

### Morning (9 AM)
1. Check `/metrics` dashboard
2. Review yesterday's ROAS by ad set
3. Pause underperformers (<2.5x)
4. Scale winners (>4x ROAS)
5. Process abandoned cart reminders

### Afternoon (2 PM)
1. Respond to customer inquiries
2. Check inventory levels
3. Monitor ad performance
4. Test new creative variants
5. Update influencer outreach

### Evening (8 PM)
1. Final metrics check
2. Plan tomorrow's tests
3. Review competitor ads
4. Brainstorm new offers
5. Update budget allocation

---

## 🔗 QUICK LINKS

### Your Site
- Homepage: http://localhost:3000
- Metrics: http://localhost:3000/metrics ⭐
- Starter Bundle: http://localhost:3000/product/starter-bundle
- Checkout: http://localhost:3000/checkout

### Documentation
- `/MILLION_DOLLAR_PLAN.md` - Full strategy
- `/LAUNCH_READINESS.md` - Detailed status
- `/IMPLEMENTATION_SUMMARY.md` - Feature list

### External Tools
- [Meta Ads Manager](https://business.facebook.com/adsmanager)
- [Canva](https://canva.com) - Ad creative design
- [Google Analytics](https://analytics.google.com)
- [Stripe Dashboard](https://dashboard.stripe.com)

---

## 💪 DAILY AFFIRMATION

**You have 64 days.**  
**You need $15,625 profit per day.**  
**The system is built. The strategy is proven.**  
**Now execute relentlessly.**

**Today's action**: Set up Meta Ads + Create 3 images  
**Tomorrow's action**: Launch $500/day campaign  
**This week's goal**: 20 orders/day @ 3.0x ROAS

**Your dashboard**: http://localhost:3000/metrics

---

**Last Updated**: October 22, 2025  
**Status**: ✅ Ready to Launch  
**Next Step**: Create Meta Business Manager account NOW 🚀
