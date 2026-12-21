import urllib.request, concurrent.futures, pathlib
root='https://uxfolio-prod.s3.us-east-1.amazonaws.com/'
u='6a91520907232e4a70c27d09/'
p='uploads/processed/'+u+'project/'
ds='6a99328484a3f53bd49e144c/'
da='6a954fe986e4644b443ee7cc/'
lo='6a91525507232e4a70c29b38/'
ab='6a91525407232e4a70c29aec/'
files={
'dashboard-cover.webp':u+da+'d8Lke26hlNsiftVa.webp',
'dashboard-mobile.webp':u+da+'x1fjajqsTr1WDIFm.webp',
'dashboard-initial.svg':u+da+'8XiARukP5wmcyngA.svg',
'dashboard-overview.webp':p+da+'section-media/Clara-536b7fd1-a387-4ccc-8dd4-09e1e35c6a8b.webp',
'dashboard-detail.webp':p+da+'section-media/Human_Sustainable_Productivity_-_1_Column_show_info_on_widget_and_show_mindset_and_context_index_values_below-a9b06277-d414-4a8f-84b6-40603b15787c.webp',
'dashboard-filter.webp':p+da+'gallery/Filter-ae6ef3ea-b93c-4edb-a22a-a3c850295d93.webp',
'dashboard-benchmark.webp':p+da+'section-media/Frame_2712-f9ffcf80-001f-468c-8154-d6fc226893da.webp',
'dashboard-hero.svg':u+da+'F3coNv6NnX1IxGHj.svg',
'ds-cover.webp':p+ds+'thumbnail/DS-6f331988-c616-438a-b09f-f16a061e6287.webp',
'ds-audit.svg':u+ds+'x3CBwN9vtN0MjZDe.svg',
'ds-architecture.svg':u+ds+'0Ym6yH6csZkS9c4v.svg',
'ds-tokens.svg':u+ds+'okgyf1SHG3Nqvml4.svg',
'ds-extra.svg':u+ds+'JW3luoIKIDcfHAH1.svg',
'ds-frame1.webp':p+ds+'section-media/Frame_1446-c0311f29-4ac1-4405-9645-dad145f40689.webp',
'ds-frame2.webp':p+ds+'section-media/Frame_1447-7f93237d-c6de-49c9-ae6d-e7afbc6a5ea9.webp',
'ds-frame3.webp':p+ds+'section-media/Frame_1449-a039398a-8116-4713-9548-27ac4d214124.webp',
'ds-frame4.webp':p+ds+'section-media/Frame_1450-10eaea99-9c49-4b1d-80da-9ed766b63fb8.webp',
'lounge-cover.webp':u+lo+'GQDY3hvGMH9sgXeS.webp',
'lounge-mobile.webp':u+lo+'inwMzTtH8sWEAOYa.webp',
'lounge-hub.webp':p+lo+'section-media/Hub-b21a2460-fdf4-4849-8398-5fc0a7c6d43c.webp',
'lounge-before.webp':p+lo+'section-media/hub_before-57f67280-3391-4971-bddf-4549bc1b31c1.webp',
'lounge-after.webp':p+lo+'section-media/hub-1-var2_desktop-8f2dcf51-6b6d-420f-9730-f5533604ca0c.webp',
'lounge-activity.webp':p+lo+'section-media/Activity_Level1-ec64559f-f128-4d6a-8b74-07545aa37644.webp',
'lounge-insights.webp':p+lo+'section-media/insights_desktop-8751db2d-f3e6-4bea-b9e9-712243c41fb9.webp',
'lounge-layout.svg':u+lo+'v1guJ3Z9BjngB9zr.svg',
'portrait.webp':u+ab+'2eJY3rwFiPdHvHvt.webp',
'photographer.webp':u+ab+'RLLvEnksn2y0mGqV.webp',
'photo1.webp':p+ab+'section-media/4765-06-cca11003-6111-482d-ba2d-17a18d2f2967.webp',
'photo2.webp':p+ab+'section-media/40780064-165b6df5-5148-487b-aacc-4018195f4e70.webp',
'photo3.webp':p+ab+'gallery/1627-02-9bf56338-e1a7-406d-ba87-ae18c7f59d31.webp',
'photo4.webp':p+ab+'gallery/EW032-3467d998-3b13-4cb4-99a4-aa4a2d416fdc.webp',
'photo5.webp':p+ab+'gallery/1572-07-738e358a-e1bd-4644-aaa6-80c16fcf46be.webp',
'photo6.webp':p+ab+'gallery/0451-14-c92e6c94-67d2-4de8-8093-dad68a8594e0.webp',
'photo7.webp':p+ab+'gallery/EW016-9bb6b5eb-f1a7-4502-be59-3ec3081f1241.webp',
'photo8.webp':p+ab+'gallery/2417-02-ea442720-59e4-4f55-b70c-7467e6515c48.webp',
'photo9.webp':p+ab+'gallery/3101-01-27b59035-76d1-492c-82ea-0d1c5aa93312.webp',
'photo10.webp':p+ab+'gallery/1624-17-83628381-263d-4be6-976d-94f18a53d3ac.webp',
'resume.pdf':u+'Resume_-_Ellie_Petersen__EN__ew9.pdf'
}
def download(item):
 name,url=item
 try:
  urllib.request.urlretrieve(root+url,'public/assets/'+name)
  print(name, pathlib.Path('public/assets/'+name).stat().st_size,flush=True)
 except Exception as e: print('ERROR', name, e,flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:list(pool.map(download,files.items()))
