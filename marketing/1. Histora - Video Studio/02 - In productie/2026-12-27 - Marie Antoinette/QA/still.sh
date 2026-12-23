# still.sh <uit.jpg> <frame,frame,...>
cd "$(dirname "$0")/../Code"; rm_=1; node render.cjs film.js ../QA/v2/t "$2,"; L=(); for f in ${2//,/ };do L+=(-i ../QA/v2/t/b$(printf %04d $f).jpg);done; n=$((${#L[@]}/2)); ffmpeg -v error -y "${L[@]}" -filter_complex "$(for((i=0;i<n;i++));do echo -n "[$i]scale=480:-1[a$i];";done)$(for((i=0;i<n;i++));do echo -n "[a$i]";done)hstack=$n" -frames:v 1 "$1"
