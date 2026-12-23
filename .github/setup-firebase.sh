#!/bin/bash
# Chạy 1 lần trong Google Cloud Shell: cho GitHub Actions của repo đưa web lên Firebase Hosting, không cần file khóa.
P=tiengtrungcohang-bc12a; R=Lehang2010/hoctiengtrung; SA=github-deploy@$P.iam.gserviceaccount.com
gcloud config set project $P -q
N=$(gcloud projects describe $P --format='value(projectNumber)')
gcloud services enable iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com && echo OK services
gcloud iam service-accounts describe $SA >/dev/null 2>&1 || gcloud iam service-accounts create github-deploy --display-name='GitHub deploy'
sleep 5
for r in roles/firebasehosting.admin roles/serviceusage.serviceUsageConsumer roles/apikeys.viewer; do
  gcloud projects add-iam-policy-binding $P --member=serviceAccount:$SA --role=$r --condition=None -q >/dev/null && echo OK $r; done
gcloud iam workload-identity-pools describe github --location=global >/dev/null 2>&1 || gcloud iam workload-identity-pools create github --location=global --display-name=GitHub
gcloud iam workload-identity-pools providers describe repo --location=global --workload-identity-pool=github >/dev/null 2>&1 || \
 gcloud iam workload-identity-pools providers create-oidc repo --location=global --workload-identity-pool=github \
  --issuer-uri=https://token.actions.githubusercontent.com \
  --attribute-mapping=google.subject=assertion.sub,attribute.repository=assertion.repository \
  --attribute-condition="assertion.repository=='$R'"
gcloud iam service-accounts add-iam-policy-binding $SA --role=roles/iam.workloadIdentityUser \
 --member=principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/github/attribute.repository/$R >/dev/null && echo OK wif
echo SITE:; curl -s -X POST -H "Authorization: Bearer $(gcloud auth print-access-token)" -H "x-goog-user-project: $P" -H 'Content-Type: application/json' -d '{}' \
 "https://firebasehosting.googleapis.com/v1beta1/projects/$P/sites?siteId=tiengtrungcohang" | grep -E '"(defaultUrl|message)"'
echo PROVIDER=projects/$N/locations/global/workloadIdentityPools/github/providers/repo
echo FINISHED
