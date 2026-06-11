# [UPDATE]: mg-backend
cd /root/repos/mg-backend &&
git pull origin master &&
rsync -av --delete --progress /root/repos/mg-backend/ /root/backend-projects/movie-guesser.com/ --exclude .editorconfig --exclude .git --exclude uploads/ --exclude uploads-quiz/ --exclude .env.development &&
pm2 stop mg-backend-nest &&
cd /root/backend-projects/movie-guesser.com &&
yarn install &&
npm run build &&
pm2 start mg-backend-nest
