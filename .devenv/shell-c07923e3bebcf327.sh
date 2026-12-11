if [ -n "$PS1" ] && [ -e $HOME/.bashrc ]; then
    source $HOME/.bashrc;
fi

shopt -u expand_aliases
PATH=${PATH:-}
nix_saved_PATH="$PATH"
XDG_DATA_DIRS=${XDG_DATA_DIRS:-}
nix_saved_XDG_DATA_DIRS="$XDG_DATA_DIRS"
SIZE='size'
export SIZE
OBJCOPY='objcopy'
export OBJCOPY
SOURCE_DATE_EPOCH='315532800'
export SOURCE_DATE_EPOCH
declare -a propagatedHostDepFiles=('propagated-host-host-deps' 'propagated-build-inputs' )
PS4='+ '
preInstallPhases=' glibPreInstallPhase'
DEVENV_ROOT='/home/m/hal-khata'
export DEVENV_ROOT
depsBuildTarget=''
export depsBuildTarget
STRIP='strip'
export STRIP
declare -a pkgsBuildBuild=('/nix/store/ii6p6kc1brz3vycqg88q4zb4xd2dmqwp-gcc-wrapper-16.2.0' '/nix/store/vpk4jmp902lmp1jgv9k9265hvybh8b1p-binutils-wrapper-2.46' )
checkPhase='justCheckPhase'
DEVENV_TASK_FILE='/nix/store/kh9mhs187jh05qswn2lbis15ibpr504a-tasks.json'
export DEVENV_TASK_FILE
allowSubstitutes=''
export allowSubstitutes
ANDROID_SDK_ROOT='/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk'
export ANDROID_SDK_ROOT
system='x86_64-linux'
export system
READELF='readelf'
export READELF
BASH='/nix/store/hasnvc0j36gg6qrdsfcx7yivx3c2bpqr-bash-5.3p20/bin/bash'
depsBuildBuildPropagated=''
export depsBuildBuildPropagated
outputDoc='out'
nativeBuildInputs='/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev /nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env /nix/store/qhkm2npssam9dzila74jk4lqnsbl1ivp-rust-analyzer-preview-1.100.1-x86_64-unknown-linux-gnu /nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1 /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev /nix/store/8p3dzhn2dy0gx8dczp1n68g53nkxfkcb-nodejs-slim-24.22.2-npm /nix/store/11mv54dsdb6z3ggm1x807mnlbmaql3nv-typescript-language-server-6.0.3 /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1 /nix/store/gsyv1hq2zbrm54xahaymf3smrbz2lqz4-jdt-language-server-1.63.0 /nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8 /nix/store/z2wyfgcxn7brfklv373fz0l9k8b5pwsg-stdenv-linux /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1 /nix/store/i06k0vff51bd0w1drji9jm70ilgp5qja-ccls-0.20250815.1 /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2 /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev /nix/store/l06kipfars48zblhrh93h28vy4myrfid-just-1.59.0 /nix/store/zzi1sgxsnhirjmmhqismzwckqc4zyy4a-sqlx-cli-0.9.0 /nix/store/ppwyg74znfhls41bdbbxzfcr1a0vqp2d-tauri-2.12.4 /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1 /nix/store/l3avk0gfsmiq682maqk7z4x15n1hy2rp-playwright-browsers /nix/store/xjvnndnlp58385j5wvb55xzfyvh8zdmp-clang-wrapper-21.1.8 /nix/store/mhq8zg6nwlv2fjhqac0ikvl9f541irp3-pkg-config-wrapper-0.29.2 /nix/store/mhq8zg6nwlv2fjhqac0ikvl9f541irp3-pkg-config-wrapper-0.29.2 /nix/store/mhq8zg6nwlv2fjhqac0ikvl9f541irp3-pkg-config-wrapper-0.29.2'
export nativeBuildInputs
CONFIG_SHELL='/nix/store/hasnvc0j36gg6qrdsfcx7yivx3c2bpqr-bash-5.3p20/bin/bash'
export CONFIG_SHELL
declare -a envBuildBuildHooks=('ccWrapper_addCVars' 'bintoolsWrapper_addLDVars' 'addNodePath' 'gettextDataDirsHook' )
OLDPWD=''
export OLDPWD
READELF_FOR_BUILD='readelf'
export READELF_FOR_BUILD
declare -a pkgsBuildTarget=()
DEVENV_DOTFILE='/home/m/hal-khata/.devenv'
export DEVENV_DOTFILE
CXX='clang++'
export CXX
GETTEXTDATADIRS_FOR_BUILD='/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/share/gettext:/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/share/gettext:/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/share/gettext'
export GETTEXTDATADIRS_FOR_BUILD
ANDROID_NDK_ROOT='/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/ndk/27.2.12479018'
export ANDROID_NDK_ROOT
outputDev='out'
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH='/nix/store/l3avk0gfsmiq682maqk7z4x15n1hy2rp-playwright-browsers/chromium-1248/chrome-linux64/chrome'
export PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
WEBKIT_DISABLE_DMABUF_RENDERER='1'
export WEBKIT_DISABLE_DMABUF_RENDERER
NIX_CC_WRAPPER_TARGET_BUILD_x86_64_unknown_linux_gnu='1'
export NIX_CC_WRAPPER_TARGET_BUILD_x86_64_unknown_linux_gnu
depsTargetTarget=''
export depsTargetTarget
STRINGS_FOR_BUILD='strings'
export STRINGS_FOR_BUILD
GDK_PIXBUF_MODULE_FILE='/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib/gdk-pixbuf-2.0/2.10.0/loaders.cache'
export GDK_PIXBUF_MODULE_FILE
NIX_NO_SELF_RPATH='1'
depsHostHost=''
export depsHostHost
doInstallCheck=''
export doInstallCheck
dontAddDisableDepTrack='1'
export dontAddDisableDepTrack
__structuredAttrs=''
export __structuredAttrs
declare -a envBuildHostHooks=('ccWrapper_addCVars' 'bintoolsWrapper_addLDVars' 'addNodePath' 'gettextDataDirsHook' )
maybe_dir='/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/share/gsettings-schemas/gtk+3-3.24.52'
declare -a pkgsHostHost=('/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev' '/nix/store/0grygvjlyyrjmfr7icmnfvmm7000ni4y-compiler-rt-libc-21.1.8' )
NIX_ENFORCE_NO_NATIVE='1'
export NIX_ENFORCE_NO_NATIVE
cmakeFlags=''
export cmakeFlags
declare -a pkgsHostTarget=()
preConfigurePhases=' updateAutotoolsGnuConfigScriptsPhase'
role_post='_FOR_BUILD'
PLAYWRIGHT_BROWSERS_PATH='/nix/store/l3avk0gfsmiq682maqk7z4x15n1hy2rp-playwright-browsers'
export PLAYWRIGHT_BROWSERS_PATH
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='true'
export PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS
shell='/nix/store/hasnvc0j36gg6qrdsfcx7yivx3c2bpqr-bash-5.3p20/bin/bash'
export shell
patches=''
export patches
NIX_BINTOOLS_FOR_BUILD='/nix/store/vpk4jmp902lmp1jgv9k9265hvybh8b1p-binutils-wrapper-2.46'
export NIX_BINTOOLS_FOR_BUILD
propagatedNativeBuildInputs=''
export propagatedNativeBuildInputs
PATH='/nix/store/ii6p6kc1brz3vycqg88q4zb4xd2dmqwp-gcc-wrapper-16.2.0/bin:/nix/store/rp1zq1p0rjfdg99rb2cfs14871y6cqaj-gcc-16.2.0/bin:/nix/store/53wag47axb3bjnwn0imzksh4c9w3mgx7-glibc-2.44-57-bin/bin:/nix/store/a50ml7za6h61m4mv4cdbvkl33c6sx5yn-coreutils-9.12/bin:/nix/store/vpk4jmp902lmp1jgv9k9265hvybh8b1p-binutils-wrapper-2.46/bin:/nix/store/45qppvrgigcmyjina7a6p82f2pf5kzmr-binutils-2.46/bin:/nix/store/lfm00fnq66xfgbn099vqckabyl5jllz6-bash-interactive-5.3p20/bin:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/bin:/nix/store/qhkm2npssam9dzila74jk4lqnsbl1ivp-rust-analyzer-preview-1.100.1-x86_64-unknown-linux-gnu/bin:/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/bin:/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/bin:/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/bin:/nix/store/8p3dzhn2dy0gx8dczp1n68g53nkxfkcb-nodejs-slim-24.22.2-npm/bin:/nix/store/11mv54dsdb6z3ggm1x807mnlbmaql3nv-typescript-language-server-6.0.3/bin:/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/bin:/nix/store/gsyv1hq2zbrm54xahaymf3smrbz2lqz4-jdt-language-server-1.63.0/bin:/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/bin:/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/bin:/nix/store/i06k0vff51bd0w1drji9jm70ilgp5qja-ccls-0.20250815.1/bin:/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/bin:/nix/store/bi3mnvps3yr4ir0jbd5vikqc4vra76xv-valgrind-3.27.1/bin:/nix/store/l06kipfars48zblhrh93h28vy4myrfid-just-1.59.0/bin:/nix/store/zzi1sgxsnhirjmmhqismzwckqc4zyy4a-sqlx-cli-0.9.0/bin:/nix/store/ppwyg74znfhls41bdbbxzfcr1a0vqp2d-tauri-2.12.4/bin:/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/bin:/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/bin:/nix/store/ylyx1gjlsbvfm1q5xh7f5x1d5bxa1gbd-dbus-1.16.2/bin:/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/bin:/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/bin:/nix/store/azrmzxmgjrmy6zsb7v1gvrq991r2n3h3-glib-2.90.0-bin/bin:/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/bin:/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/bin:/nix/store/ic27066xy2xgdddziwnnh7kl6gx25mps-bzip2-1.0.8-bin/bin:/nix/store/g39cz2xgxpcgj9dm59xds7r6jlmda22s-brotli-1.2.1/bin:/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/bin:/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/bin:/nix/store/iajp42rxi7ifx9kqwdagpwjcbhf6mjgf-fontconfig-2.18.3-bin/bin:/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/bin:/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/bin:/nix/store/ns50wasckqqv4r8rgpw11qr2snh2ni4r-libjpeg-turbo-3.2.0-bin/bin:/nix/store/s4fkp2js2vg64a8z66gs42afrmyh82s4-zstd-1.5.7-bin/bin:/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/bin:/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/bin:/nix/store/6mm66zaj29q72pcax4xhzgh4vwp6qy0y-xz-5.8.4-bin/bin:/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/bin:/nix/store/j8sxhnkaz4l1rq39zsf2p3mvyyypww0q-libtiff-4.7.2-bin/bin:/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/bin:/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/bin:/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/bin:/nix/store/r9y52b25068r9yjphsczsxpkhpqxh70l-pango-1.58.2-bin/bin:/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/bin:/nix/store/d6p3051dr31v5n738mixwg8pbn87mwjd-cups-2.4.19/bin:/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/bin:/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/bin:/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/bin:/nix/store/dhqsy67cw5cid7dhah87gdrjhkd346b0-openssl-3.5.9-bin/bin:/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/bin:/nix/store/xjvnndnlp58385j5wvb55xzfyvh8zdmp-clang-wrapper-21.1.8/bin:/nix/store/7b5pjzbhyj76idg3l4360961nyskhjdj-clang-21.1.8/bin:/nix/store/0i8mj9sjy5q26ngk544almwf14b7h8r9-binutils-wrapper-2.46/bin:/nix/store/mhq8zg6nwlv2fjhqac0ikvl9f541irp3-pkg-config-wrapper-0.29.2/bin:/nix/store/61x24n3w879ayzpcjzijqsg1pc2lvavy-patchelf-0.15.2/bin:/nix/store/0grygvjlyyrjmfr7icmnfvmm7000ni4y-compiler-rt-libc-21.1.8/bin:/nix/store/a50ml7za6h61m4mv4cdbvkl33c6sx5yn-coreutils-9.12/bin:/nix/store/5zsc280i2i7bqgjn7kln87w1ss6li22f-findutils-4.11.0/bin:/nix/store/4ar4316ix4npp991142wq8x5i129c7pd-diffutils-3.12/bin:/nix/store/x275j18p7dx6kv7vfj45saapbhbljia4-gnused-4.10/bin:/nix/store/5sgjjiqn90zmvlvlgadw7ss00nn3hpjb-gnugrep-3.12/bin:/nix/store/6jw5614njszmn5v325j9lq1fwp4p6lyx-gawk-5.4.1/bin:/nix/store/7g2i4irm3d2yvbwan7c3gr4pkgwc313p-gnutar-1.35/bin:/nix/store/pd6kmgkpz1bmpck9sc2yr520hmvrzm1l-gzip-1.15/bin:/nix/store/ic27066xy2xgdddziwnnh7kl6gx25mps-bzip2-1.0.8-bin/bin:/nix/store/xajdnxzflx2calfnqvvjh5zb6lmmjiaa-gnumake-4.4.1/bin:/nix/store/hasnvc0j36gg6qrdsfcx7yivx3c2bpqr-bash-5.3p20/bin:/nix/store/jjx4z5lamb00psmiyag0fqmc8gy2i640-patch-2.8.1/bin:/nix/store/6mm66zaj29q72pcax4xhzgh4vwp6qy0y-xz-5.8.4-bin/bin:/nix/store/4d81lw0vjpxpaf3d5shahwp2a3hs446s-file-5.48/bin'
export PATH
PKG_CONFIG_PATH='/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/lib/pkgconfig:/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/lib/pkgconfig:/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/lib/pkgconfig:/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/lib/pkgconfig:/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/lib/pkgconfig:/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/lib/pkgconfig:/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/lib/pkgconfig:/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/share/pkgconfig:/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/lib/pkgconfig:/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/lib/pkgconfig:/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/lib/pkgconfig:/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/lib/pkgconfig:/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/lib/pkgconfig:/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/lib/pkgconfig:/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/lib/pkgconfig:/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/lib/pkgconfig:/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib/pkgconfig:/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/lib/pkgconfig:/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/share/pkgconfig:/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/lib/pkgconfig:/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/lib/pkgconfig:/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/lib/pkgconfig:/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/lib/pkgconfig:/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/lib/pkgconfig:/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/lib/pkgconfig:/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/lib/pkgconfig:/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/lib/pkgconfig:/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/lib/pkgconfig:/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib/pkgconfig:/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/lib/pkgconfig:/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib/pkgconfig:/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/lib/pkgconfig:/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/share/pkgconfig:/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/lib/pkgconfig:/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/lib/pkgconfig:/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/lib/pkgconfig:/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/lib/pkgconfig:/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/lib/pkgconfig:/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/lib/pkgconfig:/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/lib/pkgconfig:/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/lib/pkgconfig:/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/lib/pkgconfig:/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/lib/pkgconfig:/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/lib/pkgconfig:/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/lib/pkgconfig:/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/lib/pkgconfig:/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/lib/pkgconfig:/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/share/pkgconfig:/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/lib/pkgconfig:/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/lib/pkgconfig:/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/lib/pkgconfig:/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/lib/pkgconfig:/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/lib/pkgconfig:/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/lib/pkgconfig:/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/lib/pkgconfig:/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib/pkgconfig:/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib/pkgconfig:/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib/pkgconfig:/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib/pkgconfig'
export PKG_CONFIG_PATH
GSETTINGS_SCHEMAS_PATH='/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/share/gsettings-schemas/gsettings-desktop-schemas-51.0:/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/share/gsettings-schemas/gtk+3-3.24.52'
export GSETTINGS_SCHEMAS_PATH
phases='buildPhase'
export phases
HOSTTYPE='x86_64'
NIX_BINTOOLS='/nix/store/0i8mj9sjy5q26ngk544almwf14b7h8r9-binutils-wrapper-2.46'
export NIX_BINTOOLS
SQLX_OFFLINE='true'
export SQLX_OFFLINE
DART_ROOT=''
export DART_ROOT
NM_FOR_BUILD='nm'
export NM_FOR_BUILD
defaultBuildInputs=''
_substituteStream_has_warned_replace_deprecation='false'
declare -a propagatedBuildDepFiles=('propagated-build-build-deps' 'propagated-native-build-inputs' 'propagated-build-target-deps' )
CC_FOR_BUILD='gcc'
export CC_FOR_BUILD
declare -a pkgsTargetTarget=()
DEVENV_PROFILE='/nix/store/llkfwwp8a5psqk78wiyf7dri0h3d6l6x-devenv-profile'
export DEVENV_PROFILE
declare -a postFixupHooks=('noBrokenSymlinksInAllOutputs' '_makeSymlinksRelative' '_multioutPropagateDev' )
declare -a envHostHostHooks=('ccWrapper_addCVars' 'bintoolsWrapper_addLDVars' 'addPkgToClassPath' 'make_glib_find_gsettings_schemas' 'findGdkPixbufLoaders' 'ccWrapper_addCVars' 'bintoolsWrapper_addLDVars' 'pkgConfigWrapper_addPkgConfigPath' )
NIX_BUILD_CORES='4'
export NIX_BUILD_CORES
RANLIB='ranlib'
export RANLIB
LD_FOR_BUILD='ld'
export LD_FOR_BUILD
outputBin='out'
CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER='/nix/store/4qnixf313drxxr3dggw60zngxcvfbxkz-devenv-rust-linker-clang'
export CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER
outputDevman='out'
configureFlags=''
export configureFlags
RUST_SRC_PATH='/nix/store/lw02n7wak5n8q0nhqvdnwdd4a0f21q4r-rust-src-1.100.1-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library'
export RUST_SRC_PATH
NIX_CFLAGS_COMPILE=' -frandom-seed=8rclyzbh6q -isystem /nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/include -fmacro-prefix-map=/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bash-interactive-5.3p20-dev -isystem /nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/include -fmacro-prefix-map=/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bash-interactive-5.3p20-dev -isystem /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/include -fmacro-prefix-map=/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2-dev -isystem /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/include -fmacro-prefix-map=/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2-dev -isystem /nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/include -fmacro-prefix-map=/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2 -isystem /nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/include -fmacro-prefix-map=/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2 -isystem /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/include -fmacro-prefix-map=/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openjdk-21.0.13.0.2+1 -isystem /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/include -fmacro-prefix-map=/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openjdk-21.0.13.0.2+1 -isystem /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/include -fmacro-prefix-map=/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gnumake-4.4.1 -isystem /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/include -fmacro-prefix-map=/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gnumake-4.4.1 -isystem /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/include -fmacro-prefix-map=/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdb-17.2 -isystem /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/include -fmacro-prefix-map=/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdb-17.2 -isystem /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/include -fmacro-prefix-map=/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-valgrind-3.27.1-dev -isystem /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/include -fmacro-prefix-map=/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-valgrind-3.27.1-dev -isystem /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/include -fmacro-prefix-map=/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-webkitgtk-2.54.2+abi=4.1-dev -isystem /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/include -fmacro-prefix-map=/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-webkitgtk-2.54.2+abi=4.1-dev -isystem /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/include -fmacro-prefix-map=/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gtk+3-3.24.52-dev -isystem /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/include -fmacro-prefix-map=/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gtk+3-3.24.52-dev -isystem /nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/include -fmacro-prefix-map=/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-at-spi2-core-2.62.0-dev -isystem /nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/include -fmacro-prefix-map=/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-at-spi2-core-2.62.0-dev -isystem /nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/include -fmacro-prefix-map=/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-dbus-1.16.2-dev -isystem /nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/include -fmacro-prefix-map=/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-dbus-1.16.2-dev -isystem /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/include -fmacro-prefix-map=/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glib-2.90.0-dev -isystem /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/include -fmacro-prefix-map=/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glib-2.90.0-dev -isystem /nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/include -fmacro-prefix-map=/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zlib-1.3.2-dev -isystem /nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/include -fmacro-prefix-map=/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zlib-1.3.2-dev -isystem /nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/include -fmacro-prefix-map=/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libffi-3.8.0-dev -isystem /nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/include -fmacro-prefix-map=/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libffi-3.8.0-dev -isystem /nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/include -fmacro-prefix-map=/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gettext-1.0 -isystem /nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/include -fmacro-prefix-map=/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gettext-1.0 -isystem /nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44/include -fmacro-prefix-map=/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glibc-iconv-2.44 -isystem /nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44/include -fmacro-prefix-map=/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glibc-iconv-2.44 -isystem /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/include -fmacro-prefix-map=/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cairo-1.18.6-dev -isystem /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/include -fmacro-prefix-map=/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cairo-1.18.6-dev -isystem /nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/include -fmacro-prefix-map=/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fontconfig-2.18.3-dev -isystem /nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/include -fmacro-prefix-map=/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fontconfig-2.18.3-dev -isystem /nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/include -fmacro-prefix-map=/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-freetype-2.14.3-dev -isystem /nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/include -fmacro-prefix-map=/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-freetype-2.14.3-dev -isystem /nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/include -fmacro-prefix-map=/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bzip2-1.0.8-dev -isystem /nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/include -fmacro-prefix-map=/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bzip2-1.0.8-dev -isystem /nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/include -fmacro-prefix-map=/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-brotli-1.2.1-dev -isystem /nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/include -fmacro-prefix-map=/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-brotli-1.2.1-dev -isystem /nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/include -fmacro-prefix-map=/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libpng-apng-1.6.59-dev -isystem /nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/include -fmacro-prefix-map=/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libpng-apng-1.6.59-dev -isystem /nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/include -fmacro-prefix-map=/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-expat-2.9.0-dev -isystem /nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/include -fmacro-prefix-map=/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-expat-2.9.0-dev -isystem /nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/include -fmacro-prefix-map=/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pixman-0.46.4 -isystem /nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/include -fmacro-prefix-map=/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pixman-0.46.4 -isystem /nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/include -fmacro-prefix-map=/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxext-1.3.7-dev -isystem /nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/include -fmacro-prefix-map=/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxext-1.3.7-dev -isystem /nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/include -fmacro-prefix-map=/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xorgproto-2025.1 -isystem /nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/include -fmacro-prefix-map=/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xorgproto-2025.1 -isystem /nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/include -fmacro-prefix-map=/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxau-1.0.12-dev -isystem /nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/include -fmacro-prefix-map=/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxau-1.0.12-dev -isystem /nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/include -fmacro-prefix-map=/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrender-0.9.13-dev -isystem /nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/include -fmacro-prefix-map=/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrender-0.9.13-dev -isystem /nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/include -fmacro-prefix-map=/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libx11-1.8.14-dev -isystem /nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/include -fmacro-prefix-map=/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libx11-1.8.14-dev -isystem /nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/include -fmacro-prefix-map=/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcb-1.17.0-dev -isystem /nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/include -fmacro-prefix-map=/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcb-1.17.0-dev -isystem /nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/include -fmacro-prefix-map=/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fribidi-1.0.18-dev -isystem /nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/include -fmacro-prefix-map=/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fribidi-1.0.18-dev -isystem /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/include -fmacro-prefix-map=/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdk-pixbuf-2.44.8-dev -isystem /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/include -fmacro-prefix-map=/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdk-pixbuf-2.44.8-dev -isystem /nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/include -fmacro-prefix-map=/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libtiff-4.7.2-dev -isystem /nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/include -fmacro-prefix-map=/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libtiff-4.7.2-dev -isystem /nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/include -fmacro-prefix-map=/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libjpeg-turbo-3.2.0-dev -isystem /nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/include -fmacro-prefix-map=/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libjpeg-turbo-3.2.0-dev -isystem /nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/include -fmacro-prefix-map=/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zstd-1.5.7-dev -isystem /nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/include -fmacro-prefix-map=/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zstd-1.5.7-dev -isystem /nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/include -fmacro-prefix-map=/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdeflate-1.26 -isystem /nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/include -fmacro-prefix-map=/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdeflate-1.26 -isystem /nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/include -fmacro-prefix-map=/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xz-5.8.4-dev -isystem /nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/include -fmacro-prefix-map=/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xz-5.8.4-dev -isystem /nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/include -fmacro-prefix-map=/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libwebp-1.6.0 -isystem /nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/include -fmacro-prefix-map=/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libwebp-1.6.0 -isystem /nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/include -fmacro-prefix-map=/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-lerc-4.2.0-dev -isystem /nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/include -fmacro-prefix-map=/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-lerc-4.2.0-dev -isystem /nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/include -fmacro-prefix-map=/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gsettings-desktop-schemas-51.0 -isystem /nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/include -fmacro-prefix-map=/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gsettings-desktop-schemas-51.0 -isystem /nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/include -fmacro-prefix-map=/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libice-1.1.2-dev -isystem /nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/include -fmacro-prefix-map=/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libice-1.1.2-dev -isystem /nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/include -fmacro-prefix-map=/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsm-1.2.6-dev -isystem /nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/include -fmacro-prefix-map=/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsm-1.2.6-dev -isystem /nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/include -fmacro-prefix-map=/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcomposite-0.4.7-dev -isystem /nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/include -fmacro-prefix-map=/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcomposite-0.4.7-dev -isystem /nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/include -fmacro-prefix-map=/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxfixes-6.0.2-dev -isystem /nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/include -fmacro-prefix-map=/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxfixes-6.0.2-dev -isystem /nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/include -fmacro-prefix-map=/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcursor-1.2.3-dev -isystem /nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/include -fmacro-prefix-map=/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcursor-1.2.3-dev -isystem /nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/include -fmacro-prefix-map=/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxdamage-1.1.7-dev -isystem /nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/include -fmacro-prefix-map=/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxdamage-1.1.7-dev -isystem /nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/include -fmacro-prefix-map=/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxi-1.8.4-dev -isystem /nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/include -fmacro-prefix-map=/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxi-1.8.4-dev -isystem /nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/include -fmacro-prefix-map=/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrandr-1.5.5-dev -isystem /nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/include -fmacro-prefix-map=/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrandr-1.5.5-dev -isystem /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/include -fmacro-prefix-map=/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pango-1.58.2-dev -isystem /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/include -fmacro-prefix-map=/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pango-1.58.2-dev -isystem /nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/include -fmacro-prefix-map=/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-harfbuzz-14.5.1-dev -isystem /nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/include -fmacro-prefix-map=/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-harfbuzz-14.5.1-dev -isystem /nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/include -fmacro-prefix-map=/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-graphite2-1.3.15-dev -isystem /nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/include -fmacro-prefix-map=/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-graphite2-1.3.15-dev -isystem /nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/include -fmacro-prefix-map=/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxft-2.3.9-dev -isystem /nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/include -fmacro-prefix-map=/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxft-2.3.9-dev -isystem /nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/include -fmacro-prefix-map=/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libglvnd-1.7.0-dev -isystem /nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/include -fmacro-prefix-map=/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libglvnd-1.7.0-dev -isystem /nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/include -fmacro-prefix-map=/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-1.26.0-dev -isystem /nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/include -fmacro-prefix-map=/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-1.26.0-dev -isystem /nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/include -fmacro-prefix-map=/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-protocols-1.50 -isystem /nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/include -fmacro-prefix-map=/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-protocols-1.50 -isystem /nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/include -fmacro-prefix-map=/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxinerama-1.1.6-dev -isystem /nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/include -fmacro-prefix-map=/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxinerama-1.1.6-dev -isystem /nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/include -fmacro-prefix-map=/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cups-2.4.19-dev -isystem /nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/include -fmacro-prefix-map=/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cups-2.4.19-dev -isystem /nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/include -fmacro-prefix-map=/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gmp-with-cxx-6.3.0-dev -isystem /nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/include -fmacro-prefix-map=/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gmp-with-cxx-6.3.0-dev -isystem /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/include -fmacro-prefix-map=/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsoup-3.8.0-dev -isystem /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/include -fmacro-prefix-map=/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsoup-3.8.0-dev -isystem /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/include -fmacro-prefix-map=/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-librsvg-2.63.0-dev -isystem /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/include -fmacro-prefix-map=/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-librsvg-2.63.0-dev -isystem /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/include -fmacro-prefix-map=/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openssl-3.5.9-dev -isystem /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/include -fmacro-prefix-map=/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openssl-3.5.9-dev -isystem /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/include -fmacro-prefix-map=/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-appindicator-0.5.92-dev -isystem /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/include -fmacro-prefix-map=/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-appindicator-0.5.92-dev -isystem /nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/include -fmacro-prefix-map=/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-indicator-0.9.4 -isystem /nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/include -fmacro-prefix-map=/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-indicator-0.9.4 -isystem /nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/include -fmacro-prefix-map=/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-ayatana-ido-0.10.4 -isystem /nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/include -fmacro-prefix-map=/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-ayatana-ido-0.10.4 -isystem /nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/include -fmacro-prefix-map=/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdbusmenu-gtk3-16.04.0 -isystem /nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/include -fmacro-prefix-map=/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdbusmenu-gtk3-16.04.0 -isystem /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/include -fmacro-prefix-map=/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xdotool-4.20260303.1 -isystem /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/include -fmacro-prefix-map=/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xdotool-4.20260303.1 -isystem /nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev/include -fmacro-prefix-map=/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-compiler-rt-libc-21.1.8-dev -isystem /nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev/include -fmacro-prefix-map=/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-compiler-rt-libc-21.1.8-dev -isystem /nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/include -fmacro-prefix-map=/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bash-interactive-5.3p20-dev -isystem /nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/include -fmacro-prefix-map=/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bash-interactive-5.3p20-dev -isystem /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/include -fmacro-prefix-map=/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2-dev -isystem /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/include -fmacro-prefix-map=/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2-dev -isystem /nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/include -fmacro-prefix-map=/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2 -isystem /nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/include -fmacro-prefix-map=/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2 -isystem /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/include -fmacro-prefix-map=/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openjdk-21.0.13.0.2+1 -isystem /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/include -fmacro-prefix-map=/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openjdk-21.0.13.0.2+1 -isystem /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/include -fmacro-prefix-map=/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gnumake-4.4.1 -isystem /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/include -fmacro-prefix-map=/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gnumake-4.4.1 -isystem /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/include -fmacro-prefix-map=/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdb-17.2 -isystem /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/include -fmacro-prefix-map=/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdb-17.2 -isystem /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/include -fmacro-prefix-map=/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-valgrind-3.27.1-dev -isystem /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/include -fmacro-prefix-map=/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-valgrind-3.27.1-dev -isystem /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/include -fmacro-prefix-map=/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-webkitgtk-2.54.2+abi=4.1-dev -isystem /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/include -fmacro-prefix-map=/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-webkitgtk-2.54.2+abi=4.1-dev -isystem /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/include -fmacro-prefix-map=/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gtk+3-3.24.52-dev -isystem /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/include -fmacro-prefix-map=/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gtk+3-3.24.52-dev -isystem /nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/include -fmacro-prefix-map=/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-at-spi2-core-2.62.0-dev -isystem /nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/include -fmacro-prefix-map=/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-at-spi2-core-2.62.0-dev -isystem /nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/include -fmacro-prefix-map=/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-dbus-1.16.2-dev -isystem /nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/include -fmacro-prefix-map=/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-dbus-1.16.2-dev -isystem /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/include -fmacro-prefix-map=/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glib-2.90.0-dev -isystem /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/include -fmacro-prefix-map=/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glib-2.90.0-dev -isystem /nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/include -fmacro-prefix-map=/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zlib-1.3.2-dev -isystem /nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/include -fmacro-prefix-map=/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zlib-1.3.2-dev -isystem /nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/include -fmacro-prefix-map=/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libffi-3.8.0-dev -isystem /nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/include -fmacro-prefix-map=/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libffi-3.8.0-dev -isystem /nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/include -fmacro-prefix-map=/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gettext-1.0 -isystem /nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/include -fmacro-prefix-map=/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gettext-1.0 -isystem /nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44/include -fmacro-prefix-map=/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glibc-iconv-2.44 -isystem /nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44/include -fmacro-prefix-map=/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glibc-iconv-2.44 -isystem /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/include -fmacro-prefix-map=/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cairo-1.18.6-dev -isystem /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/include -fmacro-prefix-map=/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cairo-1.18.6-dev -isystem /nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/include -fmacro-prefix-map=/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fontconfig-2.18.3-dev -isystem /nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/include -fmacro-prefix-map=/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fontconfig-2.18.3-dev -isystem /nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/include -fmacro-prefix-map=/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-freetype-2.14.3-dev -isystem /nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/include -fmacro-prefix-map=/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-freetype-2.14.3-dev -isystem /nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/include -fmacro-prefix-map=/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bzip2-1.0.8-dev -isystem /nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/include -fmacro-prefix-map=/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bzip2-1.0.8-dev -isystem /nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/include -fmacro-prefix-map=/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-brotli-1.2.1-dev -isystem /nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/include -fmacro-prefix-map=/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-brotli-1.2.1-dev -isystem /nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/include -fmacro-prefix-map=/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libpng-apng-1.6.59-dev -isystem /nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/include -fmacro-prefix-map=/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libpng-apng-1.6.59-dev -isystem /nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/include -fmacro-prefix-map=/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-expat-2.9.0-dev -isystem /nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/include -fmacro-prefix-map=/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-expat-2.9.0-dev -isystem /nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/include -fmacro-prefix-map=/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pixman-0.46.4 -isystem /nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/include -fmacro-prefix-map=/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pixman-0.46.4 -isystem /nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/include -fmacro-prefix-map=/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxext-1.3.7-dev -isystem /nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/include -fmacro-prefix-map=/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxext-1.3.7-dev -isystem /nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/include -fmacro-prefix-map=/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xorgproto-2025.1 -isystem /nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/include -fmacro-prefix-map=/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xorgproto-2025.1 -isystem /nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/include -fmacro-prefix-map=/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxau-1.0.12-dev -isystem /nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/include -fmacro-prefix-map=/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxau-1.0.12-dev -isystem /nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/include -fmacro-prefix-map=/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrender-0.9.13-dev -isystem /nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/include -fmacro-prefix-map=/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrender-0.9.13-dev -isystem /nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/include -fmacro-prefix-map=/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libx11-1.8.14-dev -isystem /nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/include -fmacro-prefix-map=/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libx11-1.8.14-dev -isystem /nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/include -fmacro-prefix-map=/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcb-1.17.0-dev -isystem /nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/include -fmacro-prefix-map=/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcb-1.17.0-dev -isystem /nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/include -fmacro-prefix-map=/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fribidi-1.0.18-dev -isystem /nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/include -fmacro-prefix-map=/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fribidi-1.0.18-dev -isystem /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/include -fmacro-prefix-map=/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdk-pixbuf-2.44.8-dev -isystem /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/include -fmacro-prefix-map=/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdk-pixbuf-2.44.8-dev -isystem /nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/include -fmacro-prefix-map=/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libtiff-4.7.2-dev -isystem /nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/include -fmacro-prefix-map=/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libtiff-4.7.2-dev -isystem /nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/include -fmacro-prefix-map=/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libjpeg-turbo-3.2.0-dev -isystem /nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/include -fmacro-prefix-map=/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libjpeg-turbo-3.2.0-dev -isystem /nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/include -fmacro-prefix-map=/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zstd-1.5.7-dev -isystem /nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/include -fmacro-prefix-map=/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zstd-1.5.7-dev -isystem /nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/include -fmacro-prefix-map=/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdeflate-1.26 -isystem /nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/include -fmacro-prefix-map=/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdeflate-1.26 -isystem /nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/include -fmacro-prefix-map=/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xz-5.8.4-dev -isystem /nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/include -fmacro-prefix-map=/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xz-5.8.4-dev -isystem /nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/include -fmacro-prefix-map=/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libwebp-1.6.0 -isystem /nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/include -fmacro-prefix-map=/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libwebp-1.6.0 -isystem /nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/include -fmacro-prefix-map=/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-lerc-4.2.0-dev -isystem /nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/include -fmacro-prefix-map=/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-lerc-4.2.0-dev -isystem /nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/include -fmacro-prefix-map=/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gsettings-desktop-schemas-51.0 -isystem /nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/include -fmacro-prefix-map=/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gsettings-desktop-schemas-51.0 -isystem /nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/include -fmacro-prefix-map=/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libice-1.1.2-dev -isystem /nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/include -fmacro-prefix-map=/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libice-1.1.2-dev -isystem /nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/include -fmacro-prefix-map=/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsm-1.2.6-dev -isystem /nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/include -fmacro-prefix-map=/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsm-1.2.6-dev -isystem /nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/include -fmacro-prefix-map=/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcomposite-0.4.7-dev -isystem /nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/include -fmacro-prefix-map=/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcomposite-0.4.7-dev -isystem /nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/include -fmacro-prefix-map=/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxfixes-6.0.2-dev -isystem /nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/include -fmacro-prefix-map=/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxfixes-6.0.2-dev -isystem /nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/include -fmacro-prefix-map=/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcursor-1.2.3-dev -isystem /nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/include -fmacro-prefix-map=/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcursor-1.2.3-dev -isystem /nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/include -fmacro-prefix-map=/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxdamage-1.1.7-dev -isystem /nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/include -fmacro-prefix-map=/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxdamage-1.1.7-dev -isystem /nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/include -fmacro-prefix-map=/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxi-1.8.4-dev -isystem /nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/include -fmacro-prefix-map=/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxi-1.8.4-dev -isystem /nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/include -fmacro-prefix-map=/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrandr-1.5.5-dev -isystem /nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/include -fmacro-prefix-map=/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrandr-1.5.5-dev -isystem /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/include -fmacro-prefix-map=/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pango-1.58.2-dev -isystem /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/include -fmacro-prefix-map=/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pango-1.58.2-dev -isystem /nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/include -fmacro-prefix-map=/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-harfbuzz-14.5.1-dev -isystem /nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/include -fmacro-prefix-map=/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-harfbuzz-14.5.1-dev -isystem /nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/include -fmacro-prefix-map=/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-graphite2-1.3.15-dev -isystem /nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/include -fmacro-prefix-map=/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-graphite2-1.3.15-dev -isystem /nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/include -fmacro-prefix-map=/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxft-2.3.9-dev -isystem /nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/include -fmacro-prefix-map=/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxft-2.3.9-dev -isystem /nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/include -fmacro-prefix-map=/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libglvnd-1.7.0-dev -isystem /nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/include -fmacro-prefix-map=/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libglvnd-1.7.0-dev -isystem /nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/include -fmacro-prefix-map=/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-1.26.0-dev -isystem /nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/include -fmacro-prefix-map=/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-1.26.0-dev -isystem /nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/include -fmacro-prefix-map=/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-protocols-1.50 -isystem /nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/include -fmacro-prefix-map=/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-protocols-1.50 -isystem /nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/include -fmacro-prefix-map=/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxinerama-1.1.6-dev -isystem /nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/include -fmacro-prefix-map=/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxinerama-1.1.6-dev -isystem /nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/include -fmacro-prefix-map=/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cups-2.4.19-dev -isystem /nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/include -fmacro-prefix-map=/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cups-2.4.19-dev -isystem /nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/include -fmacro-prefix-map=/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gmp-with-cxx-6.3.0-dev -isystem /nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/include -fmacro-prefix-map=/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gmp-with-cxx-6.3.0-dev -isystem /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/include -fmacro-prefix-map=/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsoup-3.8.0-dev -isystem /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/include -fmacro-prefix-map=/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsoup-3.8.0-dev -isystem /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/include -fmacro-prefix-map=/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-librsvg-2.63.0-dev -isystem /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/include -fmacro-prefix-map=/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-librsvg-2.63.0-dev -isystem /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/include -fmacro-prefix-map=/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openssl-3.5.9-dev -isystem /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/include -fmacro-prefix-map=/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openssl-3.5.9-dev -isystem /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/include -fmacro-prefix-map=/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-appindicator-0.5.92-dev -isystem /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/include -fmacro-prefix-map=/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-appindicator-0.5.92-dev -isystem /nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/include -fmacro-prefix-map=/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-indicator-0.9.4 -isystem /nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/include -fmacro-prefix-map=/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-indicator-0.9.4 -isystem /nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/include -fmacro-prefix-map=/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-ayatana-ido-0.10.4 -isystem /nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/include -fmacro-prefix-map=/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-ayatana-ido-0.10.4 -isystem /nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/include -fmacro-prefix-map=/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdbusmenu-gtk3-16.04.0 -isystem /nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/include -fmacro-prefix-map=/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdbusmenu-gtk3-16.04.0 -isystem /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/include -fmacro-prefix-map=/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xdotool-4.20260303.1 -isystem /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/include -fmacro-prefix-map=/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xdotool-4.20260303.1 -isystem /nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev/include -fmacro-prefix-map=/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-compiler-rt-libc-21.1.8-dev -isystem /nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev/include -fmacro-prefix-map=/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-compiler-rt-libc-21.1.8-dev'
export NIX_CFLAGS_COMPILE
IFS=' 	
'
FLUTTER_ROOT=''
export FLUTTER_ROOT
NIX_BINTOOLS_WRAPPER_TARGET_BUILD_x86_64_unknown_linux_gnu='1'
export NIX_BINTOOLS_WRAPPER_TARGET_BUILD_x86_64_unknown_linux_gnu
NIX_CC_FOR_BUILD='/nix/store/ii6p6kc1brz3vycqg88q4zb4xd2dmqwp-gcc-wrapper-16.2.0'
export NIX_CC_FOR_BUILD
NIX_LD_USE_RESPONSE_FILE='1'
export NIX_LD_USE_RESPONSE_FILE
CLASSPATH=''
export CLASSPATH
OSTYPE='linux-gnu'
NIX_BINTOOLS_WRAPPER_TARGET_HOST_x86_64_unknown_linux_gnu='1'
export NIX_BINTOOLS_WRAPPER_TARGET_HOST_x86_64_unknown_linux_gnu
declare -a pkgsBuildHost=('/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev' '/nix/store/lfm00fnq66xfgbn099vqckabyl5jllz6-bash-interactive-5.3p20' '/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env' '/nix/store/qhkm2npssam9dzila74jk4lqnsbl1ivp-rust-analyzer-preview-1.100.1-x86_64-unknown-linux-gnu' '/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1' '/nix/store/ii6p6kc1brz3vycqg88q4zb4xd2dmqwp-gcc-wrapper-16.2.0' '/nix/store/vpk4jmp902lmp1jgv9k9265hvybh8b1p-binutils-wrapper-2.46' '/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev' '/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2' '/nix/store/8p3dzhn2dy0gx8dczp1n68g53nkxfkcb-nodejs-slim-24.22.2-npm' '/nix/store/11mv54dsdb6z3ggm1x807mnlbmaql3nv-typescript-language-server-6.0.3' '/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1' '/nix/store/rfqdjviny2xms6x4pfxxcvvpbc1947lm-set-java-classpath-hook' '/nix/store/gsyv1hq2zbrm54xahaymf3smrbz2lqz4-jdt-language-server-1.63.0' '/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8' '/nix/store/z2wyfgcxn7brfklv373fz0l9k8b5pwsg-stdenv-linux' '/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1' '/nix/store/i06k0vff51bd0w1drji9jm70ilgp5qja-ccls-0.20250815.1' '/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2' '/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev' '/nix/store/bi3mnvps3yr4ir0jbd5vikqc4vra76xv-valgrind-3.27.1' '/nix/store/l06kipfars48zblhrh93h28vy4myrfid-just-1.59.0' '/nix/store/zzi1sgxsnhirjmmhqismzwckqc4zyy4a-sqlx-cli-0.9.0' '/nix/store/ppwyg74znfhls41bdbbxzfcr1a0vqp2d-tauri-2.12.4' '/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev' '/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev' '/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev' '/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev' '/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib' '/nix/store/ylyx1gjlsbvfm1q5xh7f5x1d5bxa1gbd-dbus-1.16.2' '/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev' '/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev' '/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2' '/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev' '/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0' '/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0' '/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44' '/nix/store/azrmzxmgjrmy6zsb7v1gvrq991r2n3h3-glib-2.90.0-bin' '/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0' '/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0' '/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev' '/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev' '/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev' '/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev' '/nix/store/ic27066xy2xgdddziwnnh7kl6gx25mps-bzip2-1.0.8-bin' '/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8' '/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev' '/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib' '/nix/store/g39cz2xgxpcgj9dm59xds7r6jlmda22s-brotli-1.2.1' '/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev' '/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59' '/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3' '/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev' '/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0' '/nix/store/iajp42rxi7ifx9kqwdagpwjcbhf6mjgf-fontconfig-2.18.3-bin' '/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib' '/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4' '/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev' '/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1' '/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev' '/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12' '/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7' '/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev' '/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev' '/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14' '/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13' '/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev' '/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0' '/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6' '/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev' '/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18' '/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev' '/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev' '/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev' '/nix/store/ns50wasckqqv4r8rgpw11qr2snh2ni4r-libjpeg-turbo-3.2.0-bin' '/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0' '/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev' '/nix/store/s4fkp2js2vg64a8z66gs42afrmyh82s4-zstd-1.5.7-bin' '/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7' '/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26' '/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev' '/nix/store/6mm66zaj29q72pcax4xhzgh4vwp6qy0y-xz-5.8.4-bin' '/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4' '/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0' '/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev' '/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0' '/nix/store/j8sxhnkaz4l1rq39zsf2p3mvyyypww0q-libtiff-4.7.2-bin' '/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2' '/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8' '/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0' '/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev' '/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2' '/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev' '/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6' '/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev' '/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev' '/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2' '/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7' '/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev' '/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3' '/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev' '/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7' '/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev' '/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4' '/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev' '/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5' '/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev' '/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev' '/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev' '/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15' '/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1' '/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev' '/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9' '/nix/store/r9y52b25068r9yjphsczsxpkhpqxh70l-pango-1.58.2-bin' '/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2' '/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev' '/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0' '/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev' '/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0' '/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50' '/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev' '/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6' '/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev' '/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev' '/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0' '/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib' '/nix/store/d6p3051dr31v5n738mixwg8pbn87mwjd-cups-2.4.19' '/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52' '/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev' '/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0' '/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1' '/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev' '/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0' '/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev' '/nix/store/dhqsy67cw5cid7dhah87gdrjhkd346b0-openssl-3.5.9-bin' '/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9' '/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev' '/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4' '/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4' '/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0' '/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92' '/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1' '/nix/store/l3avk0gfsmiq682maqk7z4x15n1hy2rp-playwright-browsers' '/nix/store/xjvnndnlp58385j5wvb55xzfyvh8zdmp-clang-wrapper-21.1.8' '/nix/store/0i8mj9sjy5q26ngk544almwf14b7h8r9-binutils-wrapper-2.46' '/nix/store/mhq8zg6nwlv2fjhqac0ikvl9f541irp3-pkg-config-wrapper-0.29.2' '/nix/store/61x24n3w879ayzpcjzijqsg1pc2lvavy-patchelf-0.15.2' '/nix/store/mx9g3gy5v63pm62130vbb1npz6fp2kf2-update-autotools-gnu-config-scripts-hook' '/nix/store/0y5xmdb7qfvimjwbq7ibg1xdgkgjwqng-no-broken-symlinks.sh' '/nix/store/cv1d7p48379km6a85h4zp6kr86brh32q-audit-tmpdir.sh' '/nix/store/85clx3b0xkdf58jn161iy80y5223ilbi-compress-man-pages.sh' '/nix/store/p3l1a5y7nllfyrjn2krlwgcc3z0cd3fq-make-symlinks-relative.sh' '/nix/store/5yzw0vhkyszf2d179m0qfkgxmp5wjjx4-move-docs.sh' '/nix/store/fyaryjvghbkpfnsyw97hb3lyb37s1pd6-move-lib64.sh' '/nix/store/kd4xwxjpjxi71jkm6ka0np72if9rm3y0-move-sbin.sh' '/nix/store/pag6l61paj1dc9sv15l7bm5c17xn5kyk-move-systemd-user-units.sh' '/nix/store/yzh0fbrlmkv6m2y6km6zn6mwnwdv51xf-multiple-outputs.sh' '/nix/store/x8c40nfigps493a07sdr2pm5s9j1cdc0-patch-shebangs.sh' '/nix/store/cickvswrvann041nqxb0rxilc46svw1n-prune-libtool-files.sh' '/nix/store/xyff06pkhki3qy1ls77w10s0v79c9il0-reproducible-builds.sh' '/nix/store/z7k98578dfzi6l3hsvbivzm7hfqlk0zc-set-source-date-epoch-to-latest.sh' '/nix/store/89igyzp72y4ky0qyj4x5r52z84w203ki-strip.sh' )
stdenv='/nix/store/z2wyfgcxn7brfklv373fz0l9k8b5pwsg-stdenv-linux'
export stdenv
AS_FOR_BUILD='as'
export AS_FOR_BUILD
CARGO_HOME='/home/m/hal-khata/.devenv/state/cargo'
export CARGO_HOME
depsBuildBuild=''
export depsBuildBuild
pkg='/nix/store/ii6p6kc1brz3vycqg88q4zb4xd2dmqwp-gcc-wrapper-16.2.0'
declare -a unpackCmdHooks=('_defaultUnpack' )
SIZE_FOR_BUILD='size'
export SIZE_FOR_BUILD
STRIP_FOR_BUILD='strip'
export STRIP_FOR_BUILD
outputDevdoc='REMOVE'
NIX_CFLAGS_COMPILE_FOR_BUILD=' -isystem /nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/include -fmacro-prefix-map=/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bash-interactive-5.3p20-dev -isystem /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/include -fmacro-prefix-map=/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2-dev -isystem /nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/include -fmacro-prefix-map=/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2 -isystem /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/include -fmacro-prefix-map=/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openjdk-21.0.13.0.2+1 -isystem /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/include -fmacro-prefix-map=/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gnumake-4.4.1 -isystem /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/include -fmacro-prefix-map=/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdb-17.2 -isystem /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/include -fmacro-prefix-map=/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-valgrind-3.27.1-dev -isystem /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/include -fmacro-prefix-map=/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-webkitgtk-2.54.2+abi=4.1-dev -isystem /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/include -fmacro-prefix-map=/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gtk+3-3.24.52-dev -isystem /nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/include -fmacro-prefix-map=/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-at-spi2-core-2.62.0-dev -isystem /nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/include -fmacro-prefix-map=/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-dbus-1.16.2-dev -isystem /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/include -fmacro-prefix-map=/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glib-2.90.0-dev -isystem /nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/include -fmacro-prefix-map=/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zlib-1.3.2-dev -isystem /nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/include -fmacro-prefix-map=/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libffi-3.8.0-dev -isystem /nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/include -fmacro-prefix-map=/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gettext-1.0 -isystem /nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44/include -fmacro-prefix-map=/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glibc-iconv-2.44 -isystem /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/include -fmacro-prefix-map=/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cairo-1.18.6-dev -isystem /nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/include -fmacro-prefix-map=/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fontconfig-2.18.3-dev -isystem /nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/include -fmacro-prefix-map=/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-freetype-2.14.3-dev -isystem /nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/include -fmacro-prefix-map=/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bzip2-1.0.8-dev -isystem /nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/include -fmacro-prefix-map=/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-brotli-1.2.1-dev -isystem /nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/include -fmacro-prefix-map=/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libpng-apng-1.6.59-dev -isystem /nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/include -fmacro-prefix-map=/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-expat-2.9.0-dev -isystem /nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/include -fmacro-prefix-map=/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pixman-0.46.4 -isystem /nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/include -fmacro-prefix-map=/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxext-1.3.7-dev -isystem /nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/include -fmacro-prefix-map=/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xorgproto-2025.1 -isystem /nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/include -fmacro-prefix-map=/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxau-1.0.12-dev -isystem /nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/include -fmacro-prefix-map=/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrender-0.9.13-dev -isystem /nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/include -fmacro-prefix-map=/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libx11-1.8.14-dev -isystem /nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/include -fmacro-prefix-map=/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcb-1.17.0-dev -isystem /nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/include -fmacro-prefix-map=/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fribidi-1.0.18-dev -isystem /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/include -fmacro-prefix-map=/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdk-pixbuf-2.44.8-dev -isystem /nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/include -fmacro-prefix-map=/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libtiff-4.7.2-dev -isystem /nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/include -fmacro-prefix-map=/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libjpeg-turbo-3.2.0-dev -isystem /nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/include -fmacro-prefix-map=/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zstd-1.5.7-dev -isystem /nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/include -fmacro-prefix-map=/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdeflate-1.26 -isystem /nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/include -fmacro-prefix-map=/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xz-5.8.4-dev -isystem /nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/include -fmacro-prefix-map=/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libwebp-1.6.0 -isystem /nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/include -fmacro-prefix-map=/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-lerc-4.2.0-dev -isystem /nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/include -fmacro-prefix-map=/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gsettings-desktop-schemas-51.0 -isystem /nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/include -fmacro-prefix-map=/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libice-1.1.2-dev -isystem /nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/include -fmacro-prefix-map=/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsm-1.2.6-dev -isystem /nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/include -fmacro-prefix-map=/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcomposite-0.4.7-dev -isystem /nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/include -fmacro-prefix-map=/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxfixes-6.0.2-dev -isystem /nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/include -fmacro-prefix-map=/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcursor-1.2.3-dev -isystem /nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/include -fmacro-prefix-map=/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxdamage-1.1.7-dev -isystem /nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/include -fmacro-prefix-map=/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxi-1.8.4-dev -isystem /nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/include -fmacro-prefix-map=/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrandr-1.5.5-dev -isystem /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/include -fmacro-prefix-map=/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pango-1.58.2-dev -isystem /nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/include -fmacro-prefix-map=/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-harfbuzz-14.5.1-dev -isystem /nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/include -fmacro-prefix-map=/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-graphite2-1.3.15-dev -isystem /nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/include -fmacro-prefix-map=/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxft-2.3.9-dev -isystem /nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/include -fmacro-prefix-map=/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libglvnd-1.7.0-dev -isystem /nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/include -fmacro-prefix-map=/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-1.26.0-dev -isystem /nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/include -fmacro-prefix-map=/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-protocols-1.50 -isystem /nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/include -fmacro-prefix-map=/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxinerama-1.1.6-dev -isystem /nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/include -fmacro-prefix-map=/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cups-2.4.19-dev -isystem /nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/include -fmacro-prefix-map=/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gmp-with-cxx-6.3.0-dev -isystem /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/include -fmacro-prefix-map=/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsoup-3.8.0-dev -isystem /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/include -fmacro-prefix-map=/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-librsvg-2.63.0-dev -isystem /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/include -fmacro-prefix-map=/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openssl-3.5.9-dev -isystem /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/include -fmacro-prefix-map=/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-appindicator-0.5.92-dev -isystem /nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/include -fmacro-prefix-map=/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-indicator-0.9.4 -isystem /nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/include -fmacro-prefix-map=/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-ayatana-ido-0.10.4 -isystem /nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/include -fmacro-prefix-map=/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdbusmenu-gtk3-16.04.0 -isystem /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/include -fmacro-prefix-map=/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xdotool-4.20260303.1 -isystem /nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev/include -fmacro-prefix-map=/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-compiler-rt-libc-21.1.8-dev -isystem /nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/include -fmacro-prefix-map=/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bash-interactive-5.3p20-dev -isystem /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/include -fmacro-prefix-map=/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2-dev -isystem /nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/include -fmacro-prefix-map=/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2 -isystem /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/include -fmacro-prefix-map=/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openjdk-21.0.13.0.2+1 -isystem /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/include -fmacro-prefix-map=/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gnumake-4.4.1 -isystem /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/include -fmacro-prefix-map=/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdb-17.2 -isystem /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/include -fmacro-prefix-map=/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-valgrind-3.27.1-dev -isystem /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/include -fmacro-prefix-map=/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-webkitgtk-2.54.2+abi=4.1-dev -isystem /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/include -fmacro-prefix-map=/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gtk+3-3.24.52-dev -isystem /nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/include -fmacro-prefix-map=/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-at-spi2-core-2.62.0-dev -isystem /nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/include -fmacro-prefix-map=/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-dbus-1.16.2-dev -isystem /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/include -fmacro-prefix-map=/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glib-2.90.0-dev -isystem /nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/include -fmacro-prefix-map=/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zlib-1.3.2-dev -isystem /nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/include -fmacro-prefix-map=/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libffi-3.8.0-dev -isystem /nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/include -fmacro-prefix-map=/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gettext-1.0 -isystem /nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44/include -fmacro-prefix-map=/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glibc-iconv-2.44 -isystem /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/include -fmacro-prefix-map=/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cairo-1.18.6-dev -isystem /nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/include -fmacro-prefix-map=/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fontconfig-2.18.3-dev -isystem /nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/include -fmacro-prefix-map=/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-freetype-2.14.3-dev -isystem /nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/include -fmacro-prefix-map=/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bzip2-1.0.8-dev -isystem /nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/include -fmacro-prefix-map=/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-brotli-1.2.1-dev -isystem /nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/include -fmacro-prefix-map=/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libpng-apng-1.6.59-dev -isystem /nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/include -fmacro-prefix-map=/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-expat-2.9.0-dev -isystem /nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/include -fmacro-prefix-map=/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pixman-0.46.4 -isystem /nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/include -fmacro-prefix-map=/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxext-1.3.7-dev -isystem /nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/include -fmacro-prefix-map=/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xorgproto-2025.1 -isystem /nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/include -fmacro-prefix-map=/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxau-1.0.12-dev -isystem /nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/include -fmacro-prefix-map=/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrender-0.9.13-dev -isystem /nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/include -fmacro-prefix-map=/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libx11-1.8.14-dev -isystem /nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/include -fmacro-prefix-map=/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcb-1.17.0-dev -isystem /nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/include -fmacro-prefix-map=/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fribidi-1.0.18-dev -isystem /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/include -fmacro-prefix-map=/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdk-pixbuf-2.44.8-dev -isystem /nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/include -fmacro-prefix-map=/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libtiff-4.7.2-dev -isystem /nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/include -fmacro-prefix-map=/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libjpeg-turbo-3.2.0-dev -isystem /nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/include -fmacro-prefix-map=/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zstd-1.5.7-dev -isystem /nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/include -fmacro-prefix-map=/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdeflate-1.26 -isystem /nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/include -fmacro-prefix-map=/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xz-5.8.4-dev -isystem /nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/include -fmacro-prefix-map=/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libwebp-1.6.0 -isystem /nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/include -fmacro-prefix-map=/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-lerc-4.2.0-dev -isystem /nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/include -fmacro-prefix-map=/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gsettings-desktop-schemas-51.0 -isystem /nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/include -fmacro-prefix-map=/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libice-1.1.2-dev -isystem /nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/include -fmacro-prefix-map=/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsm-1.2.6-dev -isystem /nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/include -fmacro-prefix-map=/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcomposite-0.4.7-dev -isystem /nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/include -fmacro-prefix-map=/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxfixes-6.0.2-dev -isystem /nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/include -fmacro-prefix-map=/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcursor-1.2.3-dev -isystem /nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/include -fmacro-prefix-map=/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxdamage-1.1.7-dev -isystem /nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/include -fmacro-prefix-map=/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxi-1.8.4-dev -isystem /nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/include -fmacro-prefix-map=/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrandr-1.5.5-dev -isystem /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/include -fmacro-prefix-map=/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pango-1.58.2-dev -isystem /nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/include -fmacro-prefix-map=/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-harfbuzz-14.5.1-dev -isystem /nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/include -fmacro-prefix-map=/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-graphite2-1.3.15-dev -isystem /nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/include -fmacro-prefix-map=/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxft-2.3.9-dev -isystem /nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/include -fmacro-prefix-map=/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libglvnd-1.7.0-dev -isystem /nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/include -fmacro-prefix-map=/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-1.26.0-dev -isystem /nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/include -fmacro-prefix-map=/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-protocols-1.50 -isystem /nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/include -fmacro-prefix-map=/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxinerama-1.1.6-dev -isystem /nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/include -fmacro-prefix-map=/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cups-2.4.19-dev -isystem /nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/include -fmacro-prefix-map=/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gmp-with-cxx-6.3.0-dev -isystem /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/include -fmacro-prefix-map=/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsoup-3.8.0-dev -isystem /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/include -fmacro-prefix-map=/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-librsvg-2.63.0-dev -isystem /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/include -fmacro-prefix-map=/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openssl-3.5.9-dev -isystem /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/include -fmacro-prefix-map=/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-appindicator-0.5.92-dev -isystem /nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/include -fmacro-prefix-map=/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-indicator-0.9.4 -isystem /nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/include -fmacro-prefix-map=/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-ayatana-ido-0.10.4 -isystem /nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/include -fmacro-prefix-map=/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdbusmenu-gtk3-16.04.0 -isystem /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/include -fmacro-prefix-map=/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xdotool-4.20260303.1 -isystem /nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev/include -fmacro-prefix-map=/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-compiler-rt-libc-21.1.8-dev -isystem /nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev/include -fmacro-prefix-map=/nix/store/07pismcxcb118acfjxq9kkiqvbrkry43-bash-interactive-5.3p20-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bash-interactive-5.3p20-dev -isystem /nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev/include -fmacro-prefix-map=/nix/store/sdf7m3dbj6ab704as2wgq2qyjrqaddyy-nodejs-slim-24.22.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2-dev -isystem /nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/include -fmacro-prefix-map=/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-nodejs-slim-24.22.2 -isystem /nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/include -fmacro-prefix-map=/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openjdk-21.0.13.0.2+1 -isystem /nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/include -fmacro-prefix-map=/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gnumake-4.4.1 -isystem /nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/include -fmacro-prefix-map=/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdb-17.2 -isystem /nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev/include -fmacro-prefix-map=/nix/store/8paqnc11b3m9yn221nrzbl8wlv4k0b0w-valgrind-3.27.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-valgrind-3.27.1-dev -isystem /nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/include -fmacro-prefix-map=/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-webkitgtk-2.54.2+abi=4.1-dev -isystem /nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/include -fmacro-prefix-map=/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gtk+3-3.24.52-dev -isystem /nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/include -fmacro-prefix-map=/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-at-spi2-core-2.62.0-dev -isystem /nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev/include -fmacro-prefix-map=/nix/store/v4nqzy8gwl5n71mlbygi9vpplbp4ww7w-dbus-1.16.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-dbus-1.16.2-dev -isystem /nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/include -fmacro-prefix-map=/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glib-2.90.0-dev -isystem /nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/include -fmacro-prefix-map=/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zlib-1.3.2-dev -isystem /nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev/include -fmacro-prefix-map=/nix/store/aw8daxmlq6rcmhz0ydvhhi6adcaidw24-libffi-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libffi-3.8.0-dev -isystem /nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/include -fmacro-prefix-map=/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gettext-1.0 -isystem /nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44/include -fmacro-prefix-map=/nix/store/4qrmbw38bksn998q0iz4x7yspg3vkn27-glibc-iconv-2.44=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-glibc-iconv-2.44 -isystem /nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev/include -fmacro-prefix-map=/nix/store/dq7w1zmhbs1jznkk5phqni5j58hhqp1d-cairo-1.18.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cairo-1.18.6-dev -isystem /nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev/include -fmacro-prefix-map=/nix/store/51r2nmv3i8a6mzc6yy0wsrrmq7xbvfp1-fontconfig-2.18.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fontconfig-2.18.3-dev -isystem /nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/include -fmacro-prefix-map=/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-freetype-2.14.3-dev -isystem /nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev/include -fmacro-prefix-map=/nix/store/kjmgsnigdk34bmb5njr21ydhvjhahkba-bzip2-1.0.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-bzip2-1.0.8-dev -isystem /nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev/include -fmacro-prefix-map=/nix/store/b11l20f7n0cmac252f6wn9k6kdr3qrmz-brotli-1.2.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-brotli-1.2.1-dev -isystem /nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev/include -fmacro-prefix-map=/nix/store/lydp0w36a38j9dgnmqbwmpg7145m8cyh-libpng-apng-1.6.59-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libpng-apng-1.6.59-dev -isystem /nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/include -fmacro-prefix-map=/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-expat-2.9.0-dev -isystem /nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/include -fmacro-prefix-map=/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pixman-0.46.4 -isystem /nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev/include -fmacro-prefix-map=/nix/store/lr8whlalis66zlf1gv5fgd9kb3ifin5g-libxext-1.3.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxext-1.3.7-dev -isystem /nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/include -fmacro-prefix-map=/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xorgproto-2025.1 -isystem /nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev/include -fmacro-prefix-map=/nix/store/rhhzcc32hljnq5kvfm9fc4lxcl6a2awh-libxau-1.0.12-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxau-1.0.12-dev -isystem /nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev/include -fmacro-prefix-map=/nix/store/96vj05171pz0dr2l4abhsch577dsgikf-libxrender-0.9.13-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrender-0.9.13-dev -isystem /nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev/include -fmacro-prefix-map=/nix/store/116jyy1j92hh36f1qpggp13f9cbhq0l9-libx11-1.8.14-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libx11-1.8.14-dev -isystem /nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev/include -fmacro-prefix-map=/nix/store/bf1anvk6n37w1pnhv9h8h9a0fpjrim4m-libxcb-1.17.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcb-1.17.0-dev -isystem /nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev/include -fmacro-prefix-map=/nix/store/2bhdk690zgz75sivzsq8v5834b2ldjd1-fribidi-1.0.18-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-fribidi-1.0.18-dev -isystem /nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/include -fmacro-prefix-map=/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gdk-pixbuf-2.44.8-dev -isystem /nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev/include -fmacro-prefix-map=/nix/store/g8fj05d70cswkrqc46dv60f9898z2hhj-libtiff-4.7.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libtiff-4.7.2-dev -isystem /nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev/include -fmacro-prefix-map=/nix/store/1jg84s7ibx4gjgzz355dgq8glksndvk8-libjpeg-turbo-3.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libjpeg-turbo-3.2.0-dev -isystem /nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev/include -fmacro-prefix-map=/nix/store/34mc2s7mv2gp2zahqi25ssqj2ajcyakb-zstd-1.5.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-zstd-1.5.7-dev -isystem /nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/include -fmacro-prefix-map=/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdeflate-1.26 -isystem /nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev/include -fmacro-prefix-map=/nix/store/dmj9dfzvp5ck21n0d626y3vz35s9gzik-xz-5.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xz-5.8.4-dev -isystem /nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/include -fmacro-prefix-map=/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libwebp-1.6.0 -isystem /nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev/include -fmacro-prefix-map=/nix/store/zly0zcd3gnw5rqyj6vi4v86zbnd1kfb6-lerc-4.2.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-lerc-4.2.0-dev -isystem /nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/include -fmacro-prefix-map=/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gsettings-desktop-schemas-51.0 -isystem /nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev/include -fmacro-prefix-map=/nix/store/isbqybpac0n2v3cjsypx2zhrg9w6glnc-libice-1.1.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libice-1.1.2-dev -isystem /nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev/include -fmacro-prefix-map=/nix/store/6p0apkwi1j4c796qgdg0jdbig921iygw-libsm-1.2.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsm-1.2.6-dev -isystem /nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev/include -fmacro-prefix-map=/nix/store/cvmpjwbjg8wh41dgxlnvl8w04a248mlp-libxcomposite-0.4.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcomposite-0.4.7-dev -isystem /nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev/include -fmacro-prefix-map=/nix/store/8kz3jnsg4xg83kx97drd63gnyjq5f3li-libxfixes-6.0.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxfixes-6.0.2-dev -isystem /nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev/include -fmacro-prefix-map=/nix/store/04w65w967q2ml4zfibkmqyw23klbv8md-libxcursor-1.2.3-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxcursor-1.2.3-dev -isystem /nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev/include -fmacro-prefix-map=/nix/store/didldd2ic95rij2d3239npz5f63kjxbq-libxdamage-1.1.7-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxdamage-1.1.7-dev -isystem /nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev/include -fmacro-prefix-map=/nix/store/l2pzrx43a8ccn9nhvmynd280g0saskk0-libxi-1.8.4-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxi-1.8.4-dev -isystem /nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev/include -fmacro-prefix-map=/nix/store/9zvbir9x39wgxzpp8k6sw9rzqv54z1mz-libxrandr-1.5.5-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxrandr-1.5.5-dev -isystem /nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/include -fmacro-prefix-map=/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-pango-1.58.2-dev -isystem /nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/include -fmacro-prefix-map=/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-harfbuzz-14.5.1-dev -isystem /nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev/include -fmacro-prefix-map=/nix/store/d9lbih9xgvmhnhsdv38f7586fcs62xwd-graphite2-1.3.15-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-graphite2-1.3.15-dev -isystem /nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev/include -fmacro-prefix-map=/nix/store/1lspqbxfgy4w0xm6anzs8w3mmb0nya0k-libxft-2.3.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxft-2.3.9-dev -isystem /nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev/include -fmacro-prefix-map=/nix/store/2mwa4dwl85hpqjsc8m92k3bqviqm5c1n-libglvnd-1.7.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libglvnd-1.7.0-dev -isystem /nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev/include -fmacro-prefix-map=/nix/store/grbq7fwfcr8x1gkfy9a8hg40kknk7q6h-wayland-1.26.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-1.26.0-dev -isystem /nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/include -fmacro-prefix-map=/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-wayland-protocols-1.50 -isystem /nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev/include -fmacro-prefix-map=/nix/store/nmy7fh6hc5j120msrgxlsg33cl606gl2-libxinerama-1.1.6-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libxinerama-1.1.6-dev -isystem /nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev/include -fmacro-prefix-map=/nix/store/l5fz4v5r50m77l4f9c18wxdnwhrz95cg-cups-2.4.19-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-cups-2.4.19-dev -isystem /nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev/include -fmacro-prefix-map=/nix/store/fs234b3nv0bv3jij5nf6jkpj5n575g8i-gmp-with-cxx-6.3.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-gmp-with-cxx-6.3.0-dev -isystem /nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/include -fmacro-prefix-map=/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libsoup-3.8.0-dev -isystem /nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/include -fmacro-prefix-map=/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-librsvg-2.63.0-dev -isystem /nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev/include -fmacro-prefix-map=/nix/store/i4q9xzcvnk6gn3ga90j3n37616x11q9d-openssl-3.5.9-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-openssl-3.5.9-dev -isystem /nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/include -fmacro-prefix-map=/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-appindicator-0.5.92-dev -isystem /nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/include -fmacro-prefix-map=/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libayatana-indicator-0.9.4 -isystem /nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/include -fmacro-prefix-map=/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-ayatana-ido-0.10.4 -isystem /nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/include -fmacro-prefix-map=/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-libdbusmenu-gtk3-16.04.0 -isystem /nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/include -fmacro-prefix-map=/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-xdotool-4.20260303.1 -isystem /nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev/include -fmacro-prefix-map=/nix/store/dj7w4a185nns37bgfwig8sa6rnr8g2yf-compiler-rt-libc-21.1.8-dev=/nix/store/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-compiler-rt-libc-21.1.8-dev'
export NIX_CFLAGS_COMPILE_FOR_BUILD
declare -a preConfigureHooks=('_multioutConfig' )
hardeningDisable=''
export hardeningDisable
doCheck=''
export doCheck
NIX_LDFLAGS_FOR_BUILD=' -L/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/lib -L/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/lib -L/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/lib -L/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/lib -L/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/lib -L/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0/lib -L/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/lib -L/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/lib -L/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/lib -L/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8/lib -L/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib/lib -L/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59/lib -L/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/lib -L/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/lib -L/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/lib -L/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib -L/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/lib -L/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7/lib -L/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/lib -L/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13/lib -L/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0/lib -L/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6/lib -L/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/lib -L/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0/lib -L/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/lib -L/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib -L/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/lib -L/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib -L/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0/lib -L/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2/lib -L/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/lib -L/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2/lib -L/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6/lib -L/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/lib -L/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/lib -L/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/lib -L/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7/lib -L/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4/lib -L/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/lib -L/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/lib -L/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1/lib -L/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/lib -L/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2/lib -L/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib -L/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0/lib -L/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/lib -L/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0/lib -L/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/lib -L/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/lib -L/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/lib -L/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/lib -L/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib -L/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9/lib -L/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib -L/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib -L/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib -L/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92/lib -L/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib -L/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/lib -L/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/lib -L/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/lib -L/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/lib -L/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/lib -L/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0/lib -L/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/lib -L/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/lib -L/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/lib -L/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8/lib -L/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib/lib -L/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59/lib -L/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/lib -L/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/lib -L/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/lib -L/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib -L/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/lib -L/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7/lib -L/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/lib -L/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13/lib -L/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0/lib -L/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6/lib -L/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/lib -L/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0/lib -L/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/lib -L/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib -L/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/lib -L/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib -L/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0/lib -L/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2/lib -L/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/lib -L/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2/lib -L/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6/lib -L/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/lib -L/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/lib -L/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/lib -L/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7/lib -L/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4/lib -L/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/lib -L/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/lib -L/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1/lib -L/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/lib -L/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2/lib -L/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib -L/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0/lib -L/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/lib -L/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0/lib -L/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/lib -L/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/lib -L/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/lib -L/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/lib -L/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib -L/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9/lib -L/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib -L/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib -L/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib -L/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92/lib -L/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib -L/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/lib -L/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/lib -L/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/lib -L/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/lib -L/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/lib -L/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0/lib -L/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/lib -L/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/lib -L/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/lib -L/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8/lib -L/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib/lib -L/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59/lib -L/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/lib -L/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/lib -L/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/lib -L/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib -L/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/lib -L/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7/lib -L/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/lib -L/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13/lib -L/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0/lib -L/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6/lib -L/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/lib -L/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0/lib -L/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/lib -L/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib -L/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/lib -L/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib -L/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0/lib -L/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2/lib -L/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/lib -L/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2/lib -L/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6/lib -L/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/lib -L/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/lib -L/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/lib -L/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7/lib -L/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4/lib -L/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/lib -L/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/lib -L/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1/lib -L/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/lib -L/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2/lib -L/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib -L/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0/lib -L/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/lib -L/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0/lib -L/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/lib -L/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/lib -L/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/lib -L/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/lib -L/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib -L/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9/lib -L/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib -L/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib -L/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib -L/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92/lib -L/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib'
export NIX_LDFLAGS_FOR_BUILD
IN_NIX_SHELL='impure'
export IN_NIX_SHELL
mesonFlags=''
export mesonFlags
DEVENV_RUNTIME='/run/user/1000/devenv-131d3dc'
export DEVENV_RUNTIME
ANDROID_HOME='/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk'
export ANDROID_HOME
buildPhase='{ echo "------------------------------------------------------------";
  echo " WARNING: the existence of this path is not guaranteed.";
  echo " It is an internal implementation detail for pkgs.mkShell.";
  echo "------------------------------------------------------------";
  echo;
  # Record all build inputs as runtime dependencies
  export;
} >> "$out"
'
export buildPhase
defaultNativeBuildInputs='/nix/store/61x24n3w879ayzpcjzijqsg1pc2lvavy-patchelf-0.15.2 /nix/store/mx9g3gy5v63pm62130vbb1npz6fp2kf2-update-autotools-gnu-config-scripts-hook /nix/store/0y5xmdb7qfvimjwbq7ibg1xdgkgjwqng-no-broken-symlinks.sh /nix/store/cv1d7p48379km6a85h4zp6kr86brh32q-audit-tmpdir.sh /nix/store/85clx3b0xkdf58jn161iy80y5223ilbi-compress-man-pages.sh /nix/store/p3l1a5y7nllfyrjn2krlwgcc3z0cd3fq-make-symlinks-relative.sh /nix/store/5yzw0vhkyszf2d179m0qfkgxmp5wjjx4-move-docs.sh /nix/store/fyaryjvghbkpfnsyw97hb3lyb37s1pd6-move-lib64.sh /nix/store/kd4xwxjpjxi71jkm6ka0np72if9rm3y0-move-sbin.sh /nix/store/pag6l61paj1dc9sv15l7bm5c17xn5kyk-move-systemd-user-units.sh /nix/store/yzh0fbrlmkv6m2y6km6zn6mwnwdv51xf-multiple-outputs.sh /nix/store/x8c40nfigps493a07sdr2pm5s9j1cdc0-patch-shebangs.sh /nix/store/cickvswrvann041nqxb0rxilc46svw1n-prune-libtool-files.sh /nix/store/xyff06pkhki3qy1ls77w10s0v79c9il0-reproducible-builds.sh /nix/store/z7k98578dfzi6l3hsvbivzm7hfqlk0zc-set-source-date-epoch-to-latest.sh /nix/store/89igyzp72y4ky0qyj4x5r52z84w203ki-strip.sh /nix/store/ii6p6kc1brz3vycqg88q4zb4xd2dmqwp-gcc-wrapper-16.2.0'
initialPath='/nix/store/a50ml7za6h61m4mv4cdbvkl33c6sx5yn-coreutils-9.12 /nix/store/5zsc280i2i7bqgjn7kln87w1ss6li22f-findutils-4.11.0 /nix/store/4ar4316ix4npp991142wq8x5i129c7pd-diffutils-3.12 /nix/store/x275j18p7dx6kv7vfj45saapbhbljia4-gnused-4.10 /nix/store/5sgjjiqn90zmvlvlgadw7ss00nn3hpjb-gnugrep-3.12 /nix/store/6jw5614njszmn5v325j9lq1fwp4p6lyx-gawk-5.4.1 /nix/store/7g2i4irm3d2yvbwan7c3gr4pkgwc313p-gnutar-1.35 /nix/store/pd6kmgkpz1bmpck9sc2yr520hmvrzm1l-gzip-1.15 /nix/store/ic27066xy2xgdddziwnnh7kl6gx25mps-bzip2-1.0.8-bin /nix/store/xajdnxzflx2calfnqvvjh5zb6lmmjiaa-gnumake-4.4.1 /nix/store/hasnvc0j36gg6qrdsfcx7yivx3c2bpqr-bash-5.3p20 /nix/store/jjx4z5lamb00psmiyag0fqmc8gy2i640-patch-2.8.1 /nix/store/6mm66zaj29q72pcax4xhzgh4vwp6qy0y-xz-5.8.4-bin /nix/store/4d81lw0vjpxpaf3d5shahwp2a3hs446s-file-5.48'
name='devenv-shell-env'
export name
outputMan='out'
preFixupPhases=' dropIconThemeCache'
CC='clang'
export CC
outputInfo='out'
HOST_PATH='/nix/store/0grygvjlyyrjmfr7icmnfvmm7000ni4y-compiler-rt-libc-21.1.8/bin:/nix/store/a50ml7za6h61m4mv4cdbvkl33c6sx5yn-coreutils-9.12/bin:/nix/store/5zsc280i2i7bqgjn7kln87w1ss6li22f-findutils-4.11.0/bin:/nix/store/4ar4316ix4npp991142wq8x5i129c7pd-diffutils-3.12/bin:/nix/store/x275j18p7dx6kv7vfj45saapbhbljia4-gnused-4.10/bin:/nix/store/5sgjjiqn90zmvlvlgadw7ss00nn3hpjb-gnugrep-3.12/bin:/nix/store/6jw5614njszmn5v325j9lq1fwp4p6lyx-gawk-5.4.1/bin:/nix/store/7g2i4irm3d2yvbwan7c3gr4pkgwc313p-gnutar-1.35/bin:/nix/store/pd6kmgkpz1bmpck9sc2yr520hmvrzm1l-gzip-1.15/bin:/nix/store/ic27066xy2xgdddziwnnh7kl6gx25mps-bzip2-1.0.8-bin/bin:/nix/store/xajdnxzflx2calfnqvvjh5zb6lmmjiaa-gnumake-4.4.1/bin:/nix/store/hasnvc0j36gg6qrdsfcx7yivx3c2bpqr-bash-5.3p20/bin:/nix/store/jjx4z5lamb00psmiyag0fqmc8gy2i640-patch-2.8.1/bin:/nix/store/6mm66zaj29q72pcax4xhzgh4vwp6qy0y-xz-5.8.4-bin/bin:/nix/store/4d81lw0vjpxpaf3d5shahwp2a3hs446s-file-5.48/bin'
export HOST_PATH
LD='ld'
export LD
buildInputs=''
export buildInputs
builder='/nix/store/hasnvc0j36gg6qrdsfcx7yivx3c2bpqr-bash-5.3p20/bin/bash'
export builder
declare -a propagatedTargetDepFiles=('propagated-target-target-deps' )
XDG_DATA_DIRS='/nix/store/lfm00fnq66xfgbn099vqckabyl5jllz6-bash-interactive-5.3p20/share:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share:/nix/store/qhkm2npssam9dzila74jk4lqnsbl1ivp-rust-analyzer-preview-1.100.1-x86_64-unknown-linux-gnu/share:/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/share:/nix/store/p6qz7sbyrk15sq92zqad72xvq3lg2r5r-nodejs-slim-24.22.2/share:/nix/store/8p3dzhn2dy0gx8dczp1n68g53nkxfkcb-nodejs-slim-24.22.2-npm/share:/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/share:/nix/store/gsyv1hq2zbrm54xahaymf3smrbz2lqz4-jdt-language-server-1.63.0/share:/nix/store/71c91xjkcj07khl9imgmgji5wzrxwy65-gnumake-4.4.1/share:/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/share:/nix/store/l06kipfars48zblhrh93h28vy4myrfid-just-1.59.0/share:/nix/store/zzi1sgxsnhirjmmhqismzwckqc4zyy4a-sqlx-cli-0.9.0/share:/nix/store/dfmf1rz3r5v744j60ycygfnwwsmipfzg-webkitgtk-2.54.2+abi=4.1-dev/share:/nix/store/4z7akbxb9ikchklz8g540as70kcng2af-gtk+3-3.24.52-dev/share:/nix/store/7zjaq8gg3b95f1arw0mhz2jgcvb8vs5q-at-spi2-core-2.62.0-dev/share:/nix/store/ylyx1gjlsbvfm1q5xh7f5x1d5bxa1gbd-dbus-1.16.2/share:/nix/store/5a6j8bvsg7w24ai8b8q6c7zn554s2h6p-glib-2.90.0-dev/share:/nix/store/5q0g4w5b65dnrwr1adq72hzdq29yawsd-zlib-1.3.2-dev/share:/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/share:/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/share:/nix/store/azrmzxmgjrmy6zsb7v1gvrq991r2n3h3-glib-2.90.0-bin/share:/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/share:/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/share:/nix/store/kzba48dmvy1kbdwqdvnnmy6x7chhwis0-freetype-2.14.3-dev/share:/nix/store/g39cz2xgxpcgj9dm59xds7r6jlmda22s-brotli-1.2.1/share:/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/share:/nix/store/mmxfsz32l77sbid699y2hrck8q069chh-expat-2.9.0-dev/share:/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/share:/nix/store/iajp42rxi7ifx9kqwdagpwjcbhf6mjgf-fontconfig-2.18.3-bin/share:/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/share:/nix/store/vmk9saz7p9k5g94k6387qyfy4w1gl45c-xorgproto-2025.1/share:/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/share:/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/share:/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/share:/nix/store/xbrcrmh7ybwmrybdrvhd70zm4sp00696-gdk-pixbuf-2.44.8-dev/share:/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/share:/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/share:/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/share:/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/share:/nix/store/k93nhk2b8g7ivwm66zma4d86fafabg3f-gsettings-desktop-schemas-51.0/share:/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/share:/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/share:/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/share:/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/share:/nix/store/31phr288gpff0w7xvyl6yzrn1hfzm9pz-pango-1.58.2-dev/share:/nix/store/qrwljh7in0xna8i06q1i28sm2w0m06c0-harfbuzz-14.5.1-dev/share:/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/share:/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/share:/nix/store/r9y52b25068r9yjphsczsxpkhpqxh70l-pango-1.58.2-bin/share:/nix/store/xx5sfvfkik0gfrk7n59zdps2kv3xpnll-wayland-protocols-1.50/share:/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/share:/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/share:/nix/store/d6p3051dr31v5n738mixwg8pbn87mwjd-cups-2.4.19/share:/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/share:/nix/store/m9zjvfd49mvi7aspkijd09h5pjn0zbyg-libsoup-3.8.0-dev/share:/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/share:/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/share:/nix/store/2v4yvkrdrkp6xnf37yamdv6pkkbzbpd0-librsvg-2.63.0-dev/share:/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/share:/nix/store/gll12y5cixvy8qj487wr1q699bha8xxz-libayatana-appindicator-0.5.92-dev/share:/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/share:/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/share:/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/share:/nix/store/mhq8zg6nwlv2fjhqac0ikvl9f541irp3-pkg-config-wrapper-0.29.2/share:/nix/store/61x24n3w879ayzpcjzijqsg1pc2lvavy-patchelf-0.15.2/share'
export XDG_DATA_DIRS
NM='nm'
export NM
DEVENV_TASKS=''
export DEVENV_TASKS
NIX_LDFLAGS='-rpath /nix/store/8rclyzbh6qp868i48isaabyd2di73mcs-devenv-shell-env/lib  -L/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/lib -L/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/lib -L/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/lib -L/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/lib -L/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/lib -L/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/lib -L/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/lib -L/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/lib -L/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/lib -L/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/lib -L/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0/lib -L/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0/lib -L/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/lib -L/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/lib -L/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/lib -L/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/lib -L/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/lib -L/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/lib -L/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8/lib -L/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8/lib -L/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib/lib -L/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib/lib -L/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59/lib -L/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59/lib -L/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/lib -L/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/lib -L/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/lib -L/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/lib -L/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/lib -L/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/lib -L/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib -L/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib -L/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/lib -L/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/lib -L/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7/lib -L/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7/lib -L/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/lib -L/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/lib -L/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13/lib -L/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13/lib -L/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0/lib -L/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0/lib -L/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6/lib -L/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6/lib -L/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/lib -L/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/lib -L/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0/lib -L/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0/lib -L/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/lib -L/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/lib -L/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib -L/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib -L/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/lib -L/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/lib -L/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib -L/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib -L/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0/lib -L/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0/lib -L/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2/lib -L/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2/lib -L/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/lib -L/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/lib -L/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2/lib -L/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2/lib -L/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6/lib -L/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6/lib -L/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/lib -L/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/lib -L/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/lib -L/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/lib -L/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/lib -L/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/lib -L/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7/lib -L/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7/lib -L/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4/lib -L/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4/lib -L/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/lib -L/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/lib -L/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/lib -L/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/lib -L/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1/lib -L/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1/lib -L/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/lib -L/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/lib -L/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2/lib -L/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2/lib -L/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib -L/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib -L/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0/lib -L/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0/lib -L/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/lib -L/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/lib -L/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0/lib -L/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0/lib -L/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/lib -L/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/lib -L/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/lib -L/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/lib -L/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/lib -L/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/lib -L/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/lib -L/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/lib -L/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib -L/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib -L/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9/lib -L/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9/lib -L/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib -L/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib -L/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib -L/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib -L/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib -L/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib -L/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92/lib -L/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92/lib -L/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib -L/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib -L/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/lib -L/nix/store/s5krksbn37bifsh53rpcxa5hzl404yi0-rust-stable-1.100.1-1.100.1/lib -L/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/lib -L/nix/store/k2jxjvfh80wzdw0r11rybb7vcmiccwyy-clang-tools-21.1.8/lib -L/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/lib -L/nix/store/000b7g0nqi237818s99w3x0by5m3iakf-gdb-17.2/lib -L/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/lib -L/nix/store/qbv74lpzb7i6zkv1kd3wzm7i758vmn1v-dbus-1.16.2-lib/lib -L/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/lib -L/nix/store/kp68n1q6r8lzpf5mxjmfasn3zq2pql4x-zlib-1.3.2/lib -L/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0/lib -L/nix/store/zy879gpqy4w1yyzf1q0cbfkpa9fvs7xf-libffi-3.8.0/lib -L/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/lib -L/nix/store/5fqzqh8jg38w6m3xn76gymn44n0n5bwm-gettext-1.0/lib -L/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/lib -L/nix/store/rj0sh9bqfc62j2jvh6zahd0a9rpnwgw9-glib-2.90.0/lib -L/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/lib -L/nix/store/wjwvwflfn09jks2gq6w470cf4qn6cbx1-at-spi2-core-2.62.0/lib -L/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8/lib -L/nix/store/930sd5x7lp8xnwvzk2fpzg5ffwbjgbcz-bzip2-1.0.8/lib -L/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib/lib -L/nix/store/sx0fyd6228r3m84d5bccs6d5kz81lh9n-brotli-1.2.1-lib/lib -L/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59/lib -L/nix/store/d7pn11xv3qyfdfx33fgwvcqlnxhlnhpj-libpng-apng-1.6.59/lib -L/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/lib -L/nix/store/92ymwd3gpjn4gf4gs9rhddmy3wi4zsb4-freetype-2.14.3/lib -L/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/lib -L/nix/store/40ixrl4ppcv6xa7r17pqxrllb9wj3b6s-expat-2.9.0/lib -L/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/lib -L/nix/store/rbppbs3qnv7as8wnz7mn5h4wx0wjq4yn-fontconfig-2.18.3-lib/lib -L/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib -L/nix/store/lc5vzk58j2xh96ckiklh7z820n3ym9y7-pixman-0.46.4/lib -L/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/lib -L/nix/store/1vf3gs73myaha9a90w4s29z0v0vprs5w-libxau-1.0.12/lib -L/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7/lib -L/nix/store/ig03w1najff9c7rfi3fm7fsnr1azkfs7-libxext-1.3.7/lib -L/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/lib -L/nix/store/nz6yl26svfj0qap9qnpvd26yp2gxn3xl-libx11-1.8.14/lib -L/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13/lib -L/nix/store/rqq907s6kn0d7b2n737c5v6qqgbp5p8x-libxrender-0.9.13/lib -L/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0/lib -L/nix/store/hnprfn6a77gb9lk42h0ib1dhqd944rvp-libxcb-1.17.0/lib -L/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6/lib -L/nix/store/r020s04y8608q03ayybg2kssia1jc9z2-cairo-1.18.6/lib -L/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/lib -L/nix/store/6v9lkf7a07n9v3yva5mw6nhjzbv0d9k0-fribidi-1.0.18/lib -L/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0/lib -L/nix/store/254b1mxrkhfykqrrw4fhzf4ks9scgm1q-libjpeg-turbo-3.2.0/lib -L/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/lib -L/nix/store/2a69456iqj6rzzc2ys7l2yypsv1w6l5m-zstd-1.5.7/lib -L/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib -L/nix/store/7pqd3hafa9cbcy426lnx4qnb05psr4mf-libdeflate-1.26/lib -L/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/lib -L/nix/store/5n1qsd423q10dlscj3k4np04imfv4nm2-xz-5.8.4/lib -L/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib -L/nix/store/b0gpq7815bq5bssdv0fkk8kpxrnjhcbm-libwebp-1.6.0/lib -L/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0/lib -L/nix/store/ja8mqzwv5qclf4kc009y7pchx8cnkn3w-lerc-4.2.0/lib -L/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2/lib -L/nix/store/v154wvscivq3j7cizhnfccyi8b1ws0kl-libtiff-4.7.2/lib -L/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/lib -L/nix/store/bgrrk1crwbmc7phgzkipmrzc9x257i88-gdk-pixbuf-2.44.8/lib -L/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2/lib -L/nix/store/z3f3cmv6kn1f85cha46z8c6fcwvx5p5k-libice-1.1.2/lib -L/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6/lib -L/nix/store/biwvzs5f2v0wk2d76nlcgva5l32b2kxj-libsm-1.2.6/lib -L/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/lib -L/nix/store/hhp85inw9g37xmgqny2ii4bdrfy06fwj-libxfixes-6.0.2/lib -L/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/lib -L/nix/store/jc5j9axzwla63bnnzbnkkfi6p6bw61s1-libxcomposite-0.4.7/lib -L/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/lib -L/nix/store/r3j78xcnqf1jl46gj7jj3bdvijyk0nvv-libxcursor-1.2.3/lib -L/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7/lib -L/nix/store/cmgd662xssc0pza0hv05kwznn5h88ag4-libxdamage-1.1.7/lib -L/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4/lib -L/nix/store/cyhr3klhvaggc0bcqqb67b25ly33bgfg-libxi-1.8.4/lib -L/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/lib -L/nix/store/s50a95k9yig5a9y1v014yg47kj0cy638-libxrandr-1.5.5/lib -L/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/lib -L/nix/store/2wldva4axp3j7q44fz9gz5p7dvi4l8v4-graphite2-1.3.15/lib -L/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1/lib -L/nix/store/l4cxxsx2zpmwm275wck1pmcl4g98dsy2-harfbuzz-14.5.1/lib -L/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/lib -L/nix/store/xq1ghdipcm4b86qpbrkscqiaswlmcdzp-libxft-2.3.9/lib -L/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2/lib -L/nix/store/qz6h0r7f1jwa8dv10jz6n7wjwk9s4v9k-pango-1.58.2/lib -L/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib -L/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib -L/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0/lib -L/nix/store/md555jfqdvwxhzm93mv3yl1ki6a2yd3g-wayland-1.26.0/lib -L/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/lib -L/nix/store/5v5157x6b5s80yin21mzbrr7iqc566sp-libxinerama-1.1.6/lib -L/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0/lib -L/nix/store/f10r84amd0qjc5dp5k4abrmp8f4wx584-gmp-with-cxx-6.3.0/lib -L/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/lib -L/nix/store/mwyp302dp3vc6r5dysnv3zb4m5py9gl5-cups-2.4.19-lib/lib -L/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/lib -L/nix/store/lymi4f7x5f54mwc8hhj5cpg0n8z82jaz-gtk+3-3.24.52/lib -L/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/lib -L/nix/store/srd6l83hc8dr35kbnll2cpwhpr44sbcn-libsoup-3.8.0/lib -L/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/lib -L/nix/store/9qai6if0m1z0hvmr18prkmswq9hys5wy-webkitgtk-2.54.2+abi=4.1/lib -L/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib -L/nix/store/hbr878lpbvawd9f1gy5jbz6la1rnlhr1-librsvg-2.63.0/lib -L/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9/lib -L/nix/store/3h4ifcg10i9j0kj5c0cmas23v15pc7cl-openssl-3.5.9/lib -L/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib -L/nix/store/cqy0rxvlind7xyi2c4wlp9l1jhicf3km-libayatana-indicator-0.9.4/lib -L/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib -L/nix/store/fv7xsizbclvljr5kp1afxadl0ka947b3-ayatana-ido-0.10.4/lib -L/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib -L/nix/store/ankzc3rwsbijx3dwhp29dg2nwikzmlk0-libdbusmenu-gtk3-16.04.0/lib -L/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92/lib -L/nix/store/prxw2c1ssrrs8wa81plx2pvzixvw0kk5-libayatana-appindicator-0.5.92/lib -L/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib -L/nix/store/ya8bbq7j1rqmgpr94908q0h1m87305qw-xdotool-4.20260303.1/lib'
export NIX_LDFLAGS
DEVENV_STATE='/home/m/hal-khata/.devenv/state'
export DEVENV_STATE
NIX_CC_WRAPPER_TARGET_HOST_x86_64_unknown_linux_gnu='1'
export NIX_CC_WRAPPER_TARGET_HOST_x86_64_unknown_linux_gnu
NIX_STORE='/nix/store'
export NIX_STORE
PKG_CONFIG='pkg-config'
export PKG_CONFIG
AR_FOR_BUILD='ar'
export AR_FOR_BUILD
depsTargetTargetPropagated=''
export depsTargetTargetPropagated
declare -a fixupOutputHooks=('_gtkCleanImmodulesCache' 'if [ -z "${dontPatchELF-}" ]; then patchELF "$prefix"; fi' 'if [[ -z "${noAuditTmpdir-}" && -e "$prefix" ]]; then auditTmpdir "$prefix"; fi' 'if [ -z "${dontGzipMan-}" ]; then compressManPages "$prefix"; fi' '_moveLib64' '_moveSbin' '_moveSystemdUserUnits' 'patchShebangsAuto' '_pruneLibtoolFiles' '_doStrip' )
preferLocalBuild='1'
export preferLocalBuild
outputLib='out'
LINENO='79'
propagatedBuildInputs=''
export propagatedBuildInputs
strictDeps=''
export strictDeps
installPhase='justInstallPhase'
outputs='out'
export outputs
depsBuildTargetPropagated=''
export depsBuildTargetPropagated
AR='ar'
export AR
CXX_FOR_BUILD='g++'
export CXX_FOR_BUILD
depsHostHostPropagated=''
export depsHostHostPropagated
outputInclude='out'
RANLIB_FOR_BUILD='ranlib'
export RANLIB_FOR_BUILD
MACHTYPE='x86_64-pc-linux-gnu'
declare -a envHostTargetHooks=('ccWrapper_addCVars' 'bintoolsWrapper_addLDVars' 'addPkgToClassPath' 'make_glib_find_gsettings_schemas' 'findGdkPixbufLoaders' 'ccWrapper_addCVars' 'bintoolsWrapper_addLDVars' 'pkgConfigWrapper_addPkgConfigPath' )
shellHook='


# Override temp directories that stdenv set to NIX_BUILD_TOP.
# Only reset those that still point to the Nix build dir; leave
# any user/CI-supplied value intact.
for var in TMP TMPDIR TEMP TEMPDIR; do
  if [ -n "${!var-}" ] && [ "${!var}" = "${NIX_BUILD_TOP-}" ]; then
    export "$var"=/tmp
  fi
done
if [ -n "${NIX_BUILD_TOP-}" ]; then
  unset NIX_BUILD_TOP
fi

# set path to locales on non-NixOS Linux hosts
if [ -z "${LOCALE_ARCHIVE-}" ]; then
  export LOCALE_ARCHIVE=/nix/store/g16pf5ggh9x65fgm5ff2nax4shly9b2m-glibc-locales-2.44-57/lib/locale/locale-archive
fi


# Make `man <tool>` find the man pages of packages in the profile.
export MANPATH="$DEVENV_PROFILE/share/man:${MANPATH:+$MANPATH:}"

# direnv helper
if [ ! type -p direnv &>/dev/null && -f .envrc ]; then
  echo "An .envrc file was detected, but the direnv command is not installed."
  echo "To use this configuration, please install direnv: https://direnv.net/docs/installation.html"
fi

mkdir -p "$DEVENV_STATE"
if [ ! -L "$DEVENV_DOTFILE/profile" ] || [ "$(/nix/store/a50ml7za6h61m4mv4cdbvkl33c6sx5yn-coreutils-9.12/bin/readlink $DEVENV_DOTFILE/profile)" != "/nix/store/llkfwwp8a5psqk78wiyf7dri0h3d6l6x-devenv-profile" ]
then
  ln -snf /nix/store/llkfwwp8a5psqk78wiyf7dri0h3d6l6x-devenv-profile "$DEVENV_DOTFILE/profile"
fi
unset 

mkdir -p /run/user/1000/devenv-131d3dc
ln -snf /run/user/1000/devenv-131d3dc /home/m/hal-khata/.devenv/run

set -e
export LD_LIBRARY_PATH="$LD_LIBRARY_PATH:/nix/store/1l0a4cq8ahhpgwx0byq2zcsi316mlzm1-vulkan-loader-1.4.363.0/lib:/nix/store/j6crvk2m147s1wp0gs26iyqm26srchxz-libglvnd-1.7.0/lib:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/build-tools/35.0.0/lib64/:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/ndk/27.2.12479018/toolchains/llvm/prebuilt/linux-x86_64/lib/:$LD_LIBRARY_PATH"

export PATH="$PATH:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/tools:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/tools/bin:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/platform-tools:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/cmdline-tools/latest/bin:/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/emulator"
cat <<EOF > local.properties
# This file was automatically generated by nix-shell.
sdk.dir=$ANDROID_HOME
ndk.dir=$ANDROID_NDK_ROOT
EOF

ANDROID_USER_HOME=$(pwd)/.android
ANDROID_AVD_HOME=$(pwd)/.android/avd

export ANDROID_USER_HOME
export ANDROID_AVD_HOME

test -e "$ANDROID_USER_HOME" || mkdir -p "$ANDROID_USER_HOME"
test -e "$ANDROID_AVD_HOME" || mkdir -p "$ANDROID_AVD_HOME"
set +e

export CARGO_INSTALL_ROOT=$(/nix/store/a50ml7za6h61m4mv4cdbvkl33c6sx5yn-coreutils-9.12/bin/realpath --no-symlinks /home/m/hal-khata/.devenv/state/cargo-install)
export PATH="$PATH:$CARGO_INSTALL_ROOT/bin"
export PATH="$PATH:${CARGO_HOME:-$HOME/.cargo}/bin"

export PATH="/home/m/hal-khata/node_modules/.bin:$PATH"



# Check whether the direnv integration is out of date.
{
  if [[ ":${DIRENV_ACTIVE-}:" == *":/home/m/hal-khata:"* ]]; then
    if [[ ! "${DEVENV_NO_DIRENVRC_OUTDATED_WARNING-}" == 1 && ! "${DEVENV_DIRENVRC_ROLLING_UPGRADE-}" == 1 ]]; then
      if [[ ${DEVENV_DIRENVRC_VERSION:-0} -lt 2 ]]; then
        direnv_line=$(grep --color=never -E "source_url.*cachix/devenv" .envrc || echo "")

        echo "✨ The direnv integration in your .envrc is out of date."
        echo ""
        echo -n "RECOMMENDED: devenv can now auto-upgrade the direnv integration. "
        if [[ -n "$direnv_line" ]]; then
          echo "To enable this feature, replace the following line in your .envrc:"
          echo ""
          echo "  $direnv_line"
          echo ""
          echo "with:"
          echo ""
          echo "  eval \"\$(devenv direnvrc)\""
        else
          echo "To enable this feature, replace the \`source_url\` line that fetches the direnvrc integration in your .envrc with:"
          echo ""
          echo "  eval \"$(devenv direnvrc)\""
        fi
        echo ""
          echo "If you prefer to continue managing the integration manually, follow the upgrade instructions at https://devenv.sh/integrations/direnv/."
          echo ""
          echo "To disable this message:"
          echo ""
          echo "  Add the following environment to your .envrc before \`use devenv\`:"
          echo ""
          echo "    export DEVENV_NO_DIRENVRC_OUTDATED_WARNING=1"
          echo ""
          echo "  Or set the following option in your devenv configuration:"
          echo ""
          echo "    devenv.warnOnNewVersion = false;"
          echo ""
      fi
    fi
  fi
} >&2

echo "--- Hal-Khata Dev Shell Ready ---"
echo "rustc:        $(which rustc)"
echo "cargo-tauri:  $(which cargo-tauri)"
echo "ANDROID_HOME: $ANDROID_HOME"
echo "Chromium:     $PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH"

'
export shellHook
OBJDUMP_FOR_BUILD='objdump'
export OBJDUMP_FOR_BUILD
AS='as'
export AS
NODE_PATH='/nix/store/8p3dzhn2dy0gx8dczp1n68g53nkxfkcb-nodejs-slim-24.22.2-npm/lib/node_modules'
export NODE_PATH
declare -a preFixupHooks=('_moveToShare' '_multioutDocs' '_multioutDevs' )
GRADLE_OPTS='-Dorg.gradle.project.android.aapt2FromMavenOverride=/nix/store/30xaaj7ikykw8zfdbahm430riqimy7dz-android-sdk-env/share/android-sdk/build-tools/35.0.0/aapt2'
export GRADLE_OPTS
NIX_CC='/nix/store/xjvnndnlp58385j5wvb55xzfyvh8zdmp-clang-wrapper-21.1.8'
export NIX_CC
NIX_PKG_CONFIG_WRAPPER_TARGET_HOST_x86_64_unknown_linux_gnu='1'
export NIX_PKG_CONFIG_WRAPPER_TARGET_HOST_x86_64_unknown_linux_gnu
OBJCOPY_FOR_BUILD='objcopy'
export OBJCOPY_FOR_BUILD
out='/nix/store/8rclyzbh6qp868i48isaabyd2di73mcs-devenv-shell-env'
export out
OPTERR='1'
declare -a postInstallHooks=('glibPostInstallHook' )
declare -a envTargetTargetHooks=()
NIX_HARDENING_ENABLE='bindnow format fortify fortify3 libcxxhardeningfast pic relro stackclashprotection stackprotector strictflexarrays1 strictoverflow zerocallusedregs'
export NIX_HARDENING_ENABLE
declare -a envBuildTargetHooks=('ccWrapper_addCVars' 'bintoolsWrapper_addLDVars' 'addNodePath' 'gettextDataDirsHook' )
prefix='/nix/store/8rclyzbh6qp868i48isaabyd2di73mcs-devenv-shell-env'
OBJDUMP='objdump'
export OBJDUMP
declare -a postUnpackHooks=('_updateSourceDateEpochFromSourceRoot' )
STRINGS='strings'
export STRINGS
JAVA_HOME='/nix/store/74icc1j3bvsjqs51mih1qh9gafawpdq2-openjdk-21.0.13.0.2+1/lib/openjdk'
export JAVA_HOME
_addRpathPrefix ()
{
 
    if [ "${NIX_NO_SELF_RPATH:-0}" != 1 ]; then
        export NIX_LDFLAGS="-rpath $1/lib ${NIX_LDFLAGS-}";
    fi
}
_multioutDocs ()
{
 
    local REMOVE=REMOVE;
    moveToOutput share/info "${!outputInfo}";
    moveToOutput share/doc "${!outputDoc}";
    moveToOutput share/gtk-doc "${!outputDevdoc}";
    moveToOutput share/devhelp/books "${!outputDevdoc}";
    moveToOutput share/man "${!outputMan}";
    moveToOutput share/man/man3 "${!outputDevman}"
}
_overrideFirst ()
{
 
    if [ -z "${!1-}" ]; then
        _assignFirst "$@";
    fi
}
ccWrapper_addCVars ()
{
 
    local role_post;
    getHostRoleEnvHook;
    local found=;
    if [ -d "$1/include" ]; then
        export NIX_CFLAGS_COMPILE${role_post}+=" -isystem $1/include";
        found=1;
    fi;
    if [ -d "$1/Library/Frameworks" ]; then
        export NIX_CFLAGS_COMPILE${role_post}+=" -iframework $1/Library/Frameworks";
        found=1;
    fi;
    if [[ -n "1" && -n ${NIX_STORE:-} && -n $found ]]; then
        local scrubbed="$NIX_STORE/eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee-${1#"$NIX_STORE"/*-}";
        export NIX_CFLAGS_COMPILE${role_post}+=" -fmacro-prefix-map=$1=$scrubbed";
    fi
}
dumpVars ()
{
 
    if [[ "${noDumpEnvVars:-0}" != 1 && -d "$NIX_BUILD_TOP" ]]; then
        local old_umask;
        old_umask=$(umask);
        umask 0077;
        export 2> /dev/null > "$NIX_BUILD_TOP/env-vars";
        umask "$old_umask";
    fi
}
nixErrorLog ()
{
 
    _nixLogWithLevel 0 "$*"
}
getTargetRoleEnvHook ()
{
 
    getRole "$depTargetOffset"
}
nixVomitLog ()
{
 
    _nixLogWithLevel 7 "$*"
}
configurePhase ()
{
 
    runHook preConfigure;
    : "${configureScript=}";
    if [[ -z "$configureScript" && -x ./configure ]]; then
        configureScript=./configure;
    fi;
    if [ -z "${dontFixLibtool:-}" ]; then
        export lt_cv_deplibs_check_method="${lt_cv_deplibs_check_method-pass_all}";
        local i;
        find . -iname "ltmain.sh" -print0 | while IFS='' read -r -d '' i; do
            echo "fixing libtool script $i";
            fixLibtool "$i";
        done;
        CONFIGURE_MTIME_REFERENCE=$(mktemp configure.mtime.reference.XXXXXX);
        find . -executable -type f -name configure -exec grep -l 'GNU Libtool is free software; you can redistribute it and/or modify' {} \; -exec touch -r {} "$CONFIGURE_MTIME_REFERENCE" \; -exec sed -i s_/usr/bin/file_file_g {} \; -exec touch -r "$CONFIGURE_MTIME_REFERENCE" {} \;;
        rm -f "$CONFIGURE_MTIME_REFERENCE";
    fi;
    if [[ -z "${dontAddPrefix:-}" && -n "$prefix" ]]; then
        local -r prefixKeyOrDefault="${prefixKey:---prefix=}";
        if [ "${prefixKeyOrDefault: -1}" = " " ]; then
            prependToVar configureFlags "$prefix";
            prependToVar configureFlags "${prefixKeyOrDefault::-1}";
        else
            prependToVar configureFlags "$prefixKeyOrDefault$prefix";
        fi;
    fi;
    if [[ -f "$configureScript" ]]; then
        if [ -z "${dontAddDisableDepTrack:-}" ]; then
            if grep -q dependency-tracking "$configureScript"; then
                prependToVar configureFlags --disable-dependency-tracking;
            fi;
        fi;
        if [ -z "${dontDisableStatic:-}" ]; then
            if grep -q enable-static "$configureScript"; then
                prependToVar configureFlags --disable-static;
            fi;
        fi;
        if [ -z "${dontPatchShebangsInConfigure:-}" ]; then
            patchShebangs --build "$configureScript";
        fi;
    fi;
    if [ -n "$configureScript" ]; then
        local -a flagsArray;
        concatTo flagsArray configureFlags configureFlagsArray;
        echoCmd 'configure flags' "${flagsArray[@]}";
        $configureScript "${flagsArray[@]}";
        unset flagsArray;
    else
        echo "no configure script, doing nothing";
    fi;
    runHook postConfigure
}
noBrokenSymlinks ()
{
 
    local -r output="${1:?}";
    local path;
    local pathParent;
    local symlinkTarget;
    local -i numDanglingSymlinks=0;
    local -i numReflexiveSymlinks=0;
    local -i numUnreadableSymlinks=0;
    if [[ ! -e $output ]]; then
        nixWarnLog "skipping non-existent output $output";
        return 0;
    fi;
    nixInfoLog "running on $output";
    while IFS= read -r -d '' path; do
        pathParent="$(dirname "$path")";
        if ! symlinkTarget="$(readlink "$path")"; then
            nixErrorLog "the symlink $path is unreadable";
            numUnreadableSymlinks+=1;
            continue;
        fi;
        if [[ $symlinkTarget == /* ]]; then
            nixInfoLog "symlink $path points to absolute target $symlinkTarget";
        else
            nixInfoLog "symlink $path points to relative target $symlinkTarget";
            symlinkTarget="$(realpath --no-symlinks --canonicalize-missing "$pathParent/$symlinkTarget")";
        fi;
        if [[ $symlinkTarget = "$TMPDIR"/* ]]; then
            nixErrorLog "the symlink $path points to $TMPDIR directory: $symlinkTarget";
            numDanglingSymlinks+=1;
            continue;
        fi;
        if [[ $symlinkTarget != "$NIX_STORE"/* ]]; then
            nixInfoLog "symlink $path points outside the Nix store; ignoring";
            continue;
        fi;
        if [[ $path == "$symlinkTarget" ]]; then
            nixErrorLog "the symlink $path is reflexive";
            numReflexiveSymlinks+=1;
        else
            if [[ ! -e $symlinkTarget ]]; then
                nixErrorLog "the symlink $path points to a missing target: $symlinkTarget";
                numDanglingSymlinks+=1;
            else
                nixDebugLog "the symlink $path is irreflexive and points to a target which exists";
            fi;
        fi;
    done < <(find "$output" -type l -print0);
    if ((numDanglingSymlinks > 0 || numReflexiveSymlinks > 0 || numUnreadableSymlinks > 0)); then
        nixErrorLog "found $numDanglingSymlinks dangling symlinks, $numReflexiveSymlinks reflexive symlinks and $numUnreadableSymlinks unreadable symlinks";
        exit 1;
    fi;
    return 0
}
addToSearchPath ()
{
 
    addToSearchPathWithCustomDelimiter ":" "$@"
}
patchShebangsAuto ()
{
 
    if [[ -z "${dontPatchShebangs-}" && -e "$prefix" ]]; then
        if [[ "$output" != out && "$output" = "$outputDev" ]]; then
            patchShebangs --build "$prefix";
        else
            patchShebangs --host "$prefix";
        fi;
    fi
}
substituteAll ()
{
 
    local input="$1";
    local output="$2";
    local -a args=();
    _allFlags;
    substitute "$input" "$output" "${args[@]}"
}
_defaultUnpack ()
{
 
    local fn="$1";
    local destination;
    if [ -d "$fn" ]; then
        destination="$(stripHash "$fn")";
        if [ -e "$destination" ]; then
            echo "Cannot copy $fn to $destination: destination already exists!";
            echo "Did you specify two \"srcs\" with the same \"name\"?";
            return 1;
        fi;
        cp -r --preserve=timestamps --reflink=auto -- "$fn" "$destination";
    else
        case "$fn" in 
            *.tar.xz | *.tar.lzma | *.txz)
                ( XZ_OPT="--threads=$NIX_BUILD_CORES" xz -d < "$fn";
                true ) | tar xf - --mode=+w --warning=no-timestamp
            ;;
            *.tar | *.tar.* | *.tgz | *.tbz2 | *.tbz)
                tar xf "$fn" --mode=+w --warning=no-timestamp
            ;;
            *)
                return 1
            ;;
        esac;
    fi
}
unpackPhase ()
{
 
    runHook preUnpack;
    if [ -z "${srcs:-}" ]; then
        if [ -z "${src:-}" ]; then
            echo 'variable $src or $srcs should point to the source';
            exit 1;
        fi;
        srcs="$src";
    fi;
    local -a srcsArray;
    concatTo srcsArray srcs;
    local -a dirsBefore=();
    local dirBefore;
    for i in *;
    do
        if [ -d "$i" ]; then
            dirsBefore+=("$i");
        fi;
    done;
    for i in "${srcsArray[@]}";
    do
        unpackFile "$i";
    done;
    : "${sourceRoot=}";
    if [ -n "${setSourceRoot:-}" ]; then
        runOneHook setSourceRoot;
    else
        if [ -z "$sourceRoot" ]; then
            for i in *;
            do
                if [ -d "$i" ]; then
                    for dirBefore in "${dirsBefore[@]}";
                    do
                        if [ "$i" = "$dirBefore" ]; then
                            continue 2;
                        fi;
                    done;
                    if [ -n "$sourceRoot" ]; then
                        echo "unpacker produced multiple directories";
                        exit 1;
                    fi;
                    sourceRoot="$i";
                fi;
            done;
        fi;
    fi;
    if [ -z "$sourceRoot" ]; then
        echo "unpacker appears to have produced no directories";
        exit 1;
    fi;
    echo "source root is $sourceRoot";
    if [ "${dontMakeSourcesWritable:-0}" != 1 ]; then
        chmod -R u+w -- "$sourceRoot";
    fi;
    runHook postUnpack
}
_moveSystemdUserUnits ()
{
 
    if [ "${dontMoveSystemdUserUnits:-0}" = 1 ]; then
        return;
    fi;
    if [ ! -e "${prefix:?}/lib/systemd/user" ]; then
        return;
    fi;
    local source="$prefix/lib/systemd/user";
    local target="$prefix/share/systemd/user";
    echo "moving $source/* to $target";
    mkdir -p "$target";
    ( shopt -s dotglob;
    for i in "$source"/*;
    do
        mv "$i" "$target";
    done );
    rmdir "$source";
    ln -s "$target" "$source"
}
_addToEnv ()
{
 
    local depHostOffset depTargetOffset;
    local pkg;
    for depHostOffset in "${allPlatOffsets[@]}";
    do
        local hookVar="${pkgHookVarVars[depHostOffset + 1]}";
        local pkgsVar="${pkgAccumVarVars[depHostOffset + 1]}";
        for depTargetOffset in "${allPlatOffsets[@]}";
        do
            (( depHostOffset <= depTargetOffset )) || continue;
            local hookRef="${hookVar}[$depTargetOffset - $depHostOffset]";
            if [[ -z "${strictDeps-}" ]]; then
                local visitedPkgs="";
                for pkg in "${pkgsBuildBuild[@]}" "${pkgsBuildHost[@]}" "${pkgsBuildTarget[@]}" "${pkgsHostHost[@]}" "${pkgsHostTarget[@]}" "${pkgsTargetTarget[@]}";
                do
                    if [[ "$visitedPkgs" = *"$pkg"* ]]; then
                        continue;
                    fi;
                    runHook "${!hookRef}" "$pkg";
                    visitedPkgs+=" $pkg";
                done;
            else
                local pkgsRef="${pkgsVar}[$depTargetOffset - $depHostOffset]";
                local pkgsSlice="${!pkgsRef}[@]";
                for pkg in ${!pkgsSlice+"${!pkgsSlice}"};
                do
                    runHook "${!hookRef}" "$pkg";
                done;
            fi;
        done;
    done
}
getAllOutputNames ()
{
 
    if [ -n "$__structuredAttrs" ]; then
        echo "${!outputs[*]}";
    else
        echo "$outputs";
    fi
}
appendToVar ()
{
 
    local -n nameref="$1";
    local useArray type;
    if [ -n "$__structuredAttrs" ]; then
        useArray=true;
    else
        useArray=false;
    fi;
    if type=$(declare -p "$1" 2> /dev/null); then
        case "${type#* }" in 
            -A*)
                echo "appendToVar(): ERROR: trying to use appendToVar on an associative array, use variable+=([\"X\"]=\"Y\") instead." 1>&2;
                return 1
            ;;
            -a*)
                useArray=true
            ;;
            *)
                useArray=false
            ;;
        esac;
    fi;
    shift;
    if $useArray; then
        nameref=(${nameref+"${nameref[@]}"} "$@");
    else
        nameref="${nameref-} $*";
    fi
}
getHostRole ()
{
 
    getRole "$hostOffset"
}
installPhase ()
{
 
    runHook preInstall;
    if [[ -z "${makeFlags-}" && -z "${makefile:-}" && ! ( -e Makefile || -e makefile || -e GNUmakefile ) ]]; then
        echo "no Makefile or custom installPhase, doing nothing";
        runHook postInstall;
        return;
    else
        foundMakefile=1;
    fi;
    if [ -n "$prefix" ]; then
        mkdir -p "$prefix";
    fi;
    local flagsArray=(${enableParallelInstalling:+-j${NIX_BUILD_CORES}} SHELL="$SHELL");
    concatTo flagsArray makeFlags makeFlagsArray installFlags installFlagsArray installTargets=install;
    echoCmd 'install flags' "${flagsArray[@]}";
    make ${makefile:+-f $makefile} "${flagsArray[@]}";
    unset flagsArray;
    runHook postInstall
}
isELF ()
{
 
    local fn="$1";
    local fd;
    local magic;
    exec {fd}< "$fn";
    LANG=C read -r -n 4 -u "$fd" magic;
    exec {fd}>&-;
    if [ "$magic" = 'ELF' ]; then
        return 0;
    else
        return 1;
    fi
}
_multioutPropagateDev ()
{
 
    if [ "$(getAllOutputNames)" = "out" ]; then
        return;
    fi;
    local outputFirst;
    for outputFirst in $(getAllOutputNames);
    do
        break;
    done;
    local propagaterOutput="$outputDev";
    if [ -z "$propagaterOutput" ]; then
        propagaterOutput="$outputFirst";
    fi;
    local outputsToPropagate=();
    if declare -p propagatedBuildOutputs &> /dev/null; then
        concatTo outputsToPropagate propagatedBuildOutputs;
    else
        local po_dirty="$outputBin $outputInclude $outputLib";
        set +o pipefail;
        readarray -t outputsToPropagate < <(echo "$po_dirty" | tr -s ' ' '\n' | grep -v -F "$propagaterOutput" | sort -u);
        set -o pipefail;
    fi;
    if [[ "${#outputsToPropagate[@]}" -eq 0 ]]; then
        return;
    fi;
    mkdir -p "${!propagaterOutput}"/nix-support;
    for output in "${outputsToPropagate[@]}";
    do
        echo -n " ${!output}" >> "${!propagaterOutput}"/nix-support/propagated-build-inputs;
    done
}
isScript ()
{
 
    local fn="$1";
    local fd;
    local magic;
    exec {fd}< "$fn";
    LANG=C read -r -n 2 -u "$fd" magic;
    exec {fd}>&-;
    if [[ "$magic" =~ \#! ]]; then
        return 0;
    else
        return 1;
    fi
}
justInstallPhase ()
{
 
    runHook preInstall;
    local flagsArray=();
    concatTo flagsArray justFlags justFlagsArray installTargets=install;
    echoCmd 'install flags' "${flagsArray[@]}";
    just "${flagsArray[@]}";
    runHook postInstall
}
recordPropagatedDependencies ()
{
 
    declare -ra flatVars=(depsBuildBuildPropagated propagatedNativeBuildInputs depsBuildTargetPropagated depsHostHostPropagated propagatedBuildInputs depsTargetTargetPropagated);
    declare -ra flatFiles=("${propagatedBuildDepFiles[@]}" "${propagatedHostDepFiles[@]}" "${propagatedTargetDepFiles[@]}");
    local propagatedInputsIndex;
    for propagatedInputsIndex in "${!flatVars[@]}";
    do
        local propagatedInputsSlice="${flatVars[$propagatedInputsIndex]}[@]";
        local propagatedInputsFile="${flatFiles[$propagatedInputsIndex]}";
        [[ -n "${!propagatedInputsSlice}" ]] || continue;
        mkdir -p "${!outputDev}/nix-support";
        printWords ${!propagatedInputsSlice} > "${!outputDev}/nix-support/$propagatedInputsFile";
    done
}
consumeEntire ()
{
 
    if IFS='' read -r -d '' "$1"; then
        echo "consumeEntire(): ERROR: Input null bytes, won't process" 1>&2;
        return 1;
    fi
}
exitHandler ()
{
 
    exitCode="$?";
    set +e;
    if [ -n "${showBuildStats:-}" ]; then
        read -r -d '' -a buildTimes < <(times);
        echo "build times:";
        echo "user time for the shell             ${buildTimes[0]}";
        echo "system time for the shell           ${buildTimes[1]}";
        echo "user time for all child processes   ${buildTimes[2]}";
        echo "system time for all child processes ${buildTimes[3]}";
    fi;
    if (( "$exitCode" != 0 )); then
        runHook failureHook;
        if [ -n "${succeedOnFailure:-}" ]; then
            echo "build failed with exit code $exitCode (ignored)";
            mkdir -p "$out/nix-support";
            printf "%s" "$exitCode" > "$out/nix-support/failed";
            exit 0;
        fi;
    else
        runHook exitHook;
    fi;
    return "$exitCode"
}
getRole ()
{
 
    case $1 in 
        -1)
            role_post='_FOR_BUILD'
        ;;
        0)
            role_post=''
        ;;
        1)
            role_post='_FOR_TARGET'
        ;;
        *)
            echo "pkg-config-role-hook: used as improper sort of dependency" 1>&2;
            return 1
        ;;
    esac
}
patchELF ()
{
 
    local dir="$1";
    [ -e "$dir" ] || return 0;
    echo "shrinking RPATHs of ELF executables and libraries in $dir";
    local i;
    while IFS= read -r -d '' i; do
        if [[ "$i" =~ .build-id ]]; then
            continue;
        fi;
        if ! isELF "$i"; then
            continue;
        fi;
        echo "shrinking $i";
        patchelf --shrink-rpath "$i" || true;
    done < <(find "$dir" -type f -print0)
}
updateAutotoolsGnuConfigScriptsPhase ()
{
 
    if [ -n "${dontUpdateAutotoolsGnuConfigScripts-}" ]; then
        return;
    fi;
    for script in config.sub config.guess;
    do
        for f in $(find . -type f -name "$script");
        do
            echo "Updating Autotools / GNU config script to a newer upstream version: $f";
            cp -f "/nix/store/zf3wrhmm315grcqw2q5gxxabfbbxys29-gnu-config-2024-01-01/$script" "$f";
        done;
    done
}
_multioutDevs ()
{
 
    if [ "$(getAllOutputNames)" = "out" ] || [ -z "${moveToDev-1}" ]; then
        return;
    fi;
    moveToOutput include "${!outputInclude}";
    moveToOutput lib/pkgconfig "${!outputDev}";
    moveToOutput share/pkgconfig "${!outputDev}";
    moveToOutput lib/cmake "${!outputDev}";
    moveToOutput share/aclocal "${!outputDev}";
    for f in "${!outputDev}"/{lib,share}/pkgconfig/*.pc;
    do
        echo "Patching '$f' includedir to output ${!outputInclude}";
        sed -i "/^includedir=/s,=\${prefix},=${!outputInclude}," "$f";
    done
}
glibPostInstallHook ()
{
 
    if [ -d "$prefix/share/glib-2.0/schemas" ]; then
        mkdir -p "${!outputLib}/share/gsettings-schemas/$name/glib-2.0";
        mv "$prefix/share/glib-2.0/schemas" "${!outputLib}/share/gsettings-schemas/$name/glib-2.0/";
    fi;
    addToSearchPath GSETTINGS_SCHEMAS_PATH "${!outputLib}/share/gsettings-schemas/$name"
}
stripDirs ()
{
 
    local cmd="$1";
    local ranlibCmd="$2";
    local paths="$3";
    local stripFlags="$4";
    local excludeFlags=();
    local pathsNew=;
    [ -z "$cmd" ] && echo "stripDirs: Strip command is empty" 1>&2 && exit 1;
    [ -z "$ranlibCmd" ] && echo "stripDirs: Ranlib command is empty" 1>&2 && exit 1;
    local pattern;
    if [ -n "${stripExclude:-}" ]; then
        for pattern in "${stripExclude[@]}";
        do
            excludeFlags+=(-a '!' '(' -name "$pattern" -o -wholename "$prefix/$pattern" ')');
        done;
    fi;
    local p;
    for p in ${paths};
    do
        if [ -e "$prefix/$p" ]; then
            pathsNew="${pathsNew} $prefix/$p";
        fi;
    done;
    paths=${pathsNew};
    if [ -n "${paths}" ]; then
        echo "stripping (with command $cmd and flags $stripFlags) in$paths";
        local striperr;
        striperr="$(mktemp --tmpdir="$TMPDIR" 'striperr.XXXXXX')";
        find $paths -type f "${excludeFlags[@]}" -a '!' -path "$prefix/lib/debug/*" -printf '%D-%i,%p\0' | sort -t, -k1,1 -u -z | cut -d, -f2- -z | xargs -r -0 -n1 -P "$NIX_BUILD_CORES" -- $cmd $stripFlags 2> "$striperr" || exit_code=$?;
        [[ "$exit_code" = 123 || -z "$exit_code" ]] || ( cat "$striperr" 1>&2 && exit 1 );
        rm "$striperr";
        find $paths -name '*.a' -type f -exec $ranlibCmd '{}' \; 2> /dev/null;
    fi
}
nixDebugLog ()
{
 
    _nixLogWithLevel 6 "$*"
}
moveToOutput ()
{
 
    local patt="$1";
    local dstOut="$2";
    local output;
    for output in $(getAllOutputNames);
    do
        if [ "${!output}" = "$dstOut" ]; then
            continue;
        fi;
        local srcPath;
        for srcPath in "${!output}"/$patt;
        do
            if [ ! -e "$srcPath" ] && [ ! -L "$srcPath" ]; then
                continue;
            fi;
            if [ "$dstOut" = REMOVE ]; then
                echo "Removing $srcPath";
                rm -r "$srcPath";
            else
                local dstPath="$dstOut${srcPath#${!output}}";
                echo "Moving $srcPath to $dstPath";
                if [ -d "$dstPath" ] && [ -d "$srcPath" ]; then
                    rmdir "$srcPath" --ignore-fail-on-non-empty;
                    if [ -d "$srcPath" ]; then
                        mv -t "$dstPath" "$srcPath"/*;
                        rmdir "$srcPath";
                    fi;
                else
                    mkdir -p "$(readlink -m "$dstPath/..")";
                    mv "$srcPath" "$dstPath";
                fi;
            fi;
            local srcParent="$(readlink -m "$srcPath/..")";
            if [ -n "$(find "$srcParent" -maxdepth 0 -type d -empty 2> /dev/null)" ]; then
                echo "Removing empty $srcParent/ and (possibly) its parents";
                rmdir -p --ignore-fail-on-non-empty "$srcParent" 2> /dev/null || true;
            fi;
        done;
    done
}
auditTmpdir ()
{
 
    local dir="$1";
    [ -e "$dir" ] || return 0;
    echo "checking for references to $TMPDIR/ in $dir...";
    local tmpdir elf_fifo script_fifo;
    tmpdir="$(mktemp -d)";
    elf_fifo="$tmpdir/elf";
    script_fifo="$tmpdir/script";
    mkfifo "$elf_fifo" "$script_fifo";
    ( find "$dir" -type f -not -path '*/.build-id/*' -print0 | while IFS= read -r -d '' file; do
        if isELF "$file"; then
            printf '%s\0' "$file" 1>&3;
        else
            if isScript "$file"; then
                filename=${file##*/};
                dir=${file%/*};
                if [ -e "$dir/.$filename-wrapped" ]; then
                    printf '%s\0' "$file" 1>&4;
                fi;
            fi;
        fi;
    done;
    exec 3>&- 4>&- ) 3> "$elf_fifo" 4> "$script_fifo" & ( xargs -0 -r -P "$NIX_BUILD_CORES" -n 1 sh -c '
            if { printf :; patchelf --print-rpath "$1"; } | grep -q -F ":$TMPDIR/"; then
                echo "RPATH of binary $1 contains a forbidden reference to $TMPDIR/"
                exit 1
            fi
        ' _ < "$elf_fifo" ) & local pid_elf=$!;
    local pid_script;
    ( xargs -0 -r -P "$NIX_BUILD_CORES" -n 1 sh -c '
            if grep -q -F "$TMPDIR/" "$1"; then
                echo "wrapper script $1 contains a forbidden reference to $TMPDIR/"
                exit 1
            fi
        ' _ < "$script_fifo" ) & local pid_script=$!;
    wait "$pid_elf" || { 
        echo "Some binaries contain forbidden references to $TMPDIR/. Check the error above!";
        exit 1
    };
    wait "$pid_script" || { 
        echo "Some scripts contain forbidden references to $TMPDIR/. Check the error above!";
        exit 1
    };
    rm -r "$tmpdir"
}
_activatePkgs ()
{
 
    local hostOffset targetOffset;
    local pkg;
    for hostOffset in "${allPlatOffsets[@]}";
    do
        local pkgsVar="${pkgAccumVarVars[hostOffset + 1]}";
        for targetOffset in "${allPlatOffsets[@]}";
        do
            (( hostOffset <= targetOffset )) || continue;
            local pkgsRef="${pkgsVar}[$targetOffset - $hostOffset]";
            local pkgsSlice="${!pkgsRef}[@]";
            for pkg in ${!pkgsSlice+"${!pkgsSlice}"};
            do
                activatePackage "$pkg" "$hostOffset" "$targetOffset";
            done;
        done;
    done
}
addEnvHooks ()
{
 
    local depHostOffset="$1";
    shift;
    local pkgHookVarsSlice="${pkgHookVarVars[$depHostOffset + 1]}[@]";
    local pkgHookVar;
    for pkgHookVar in "${!pkgHookVarsSlice}";
    do
        eval "${pkgHookVar}s"'+=("$@")';
    done
}
nixTalkativeLog ()
{
 
    _nixLogWithLevel 4 "$*"
}
_makeSymlinksRelative ()
{
 
    local prefixes;
    prefixes=();
    for output in $(getAllOutputNames);
    do
        [ ! -e "${!output}" ] && continue;
        prefixes+=("${!output}");
    done;
    find "${prefixes[@]}" -type l -printf '%H\0%p\0' | xargs -0 -n2 -r -P "$NIX_BUILD_CORES" sh -c '
      output="$1"
      link="$2"

      linkTarget=$(readlink "$link")

      # only touch links that point inside the same output tree
      [[ $linkTarget == "$output"/* ]] || exit 0

      if [ ! -e "$linkTarget" ]; then
        echo "the symlink $link is broken, it points to $linkTarget (which is missing)"
      fi

      echo "making symlink relative: $link"
      ln -snrf "$linkTarget" "$link"
    ' _
}
concatTo ()
{
 
    local -;
    set -o noglob;
    local -n targetref="$1";
    shift;
    local arg default name type;
    for arg in "$@";
    do
        IFS="=" read -r name default <<< "$arg";
        local -n nameref="$name";
        if [[ -z "${nameref[*]}" && -n "$default" ]]; then
            targetref+=("$default");
        else
            if type=$(declare -p "$name" 2> /dev/null); then
                case "${type#* }" in 
                    -A*)
                        echo "concatTo(): ERROR: trying to use concatTo on an associative array." 1>&2;
                        return 1
                    ;;
                    -a*)
                        targetref+=("${nameref[@]}")
                    ;;
                    *)
                        if [[ "$name" = *"Array" ]]; then
                            nixErrorLog "concatTo(): $name is not declared as array, treating as a singleton. This will become an error in future";
                            targetref+=(${nameref+"${nameref[@]}"});
                        else
                            targetref+=(${nameref-});
                        fi
                    ;;
                esac;
            fi;
        fi;
    done
}
compressManPages ()
{
 
    local dir="$1";
    if [ -L "$dir"/share ] || [ -L "$dir"/share/man ] || [ ! -d "$dir/share/man" ]; then
        return;
    fi;
    echo "gzipping man pages under $dir/share/man/";
    find "$dir"/share/man/ -type f -a '!' -regex '.*\.\(bz2\|gz\|xz\)$' -print0 | xargs -0 -n1 -P "$NIX_BUILD_CORES" gzip -n -f;
    find "$dir"/share/man/ -type l -a '!' -regex '.*\.\(bz2\|gz\|xz\)$' -print0 | sort -z | while IFS= read -r -d '' f; do
        local target;
        target="$(readlink -f "$f")";
        if [ -f "$target".gz ]; then
            ln -sf "$target".gz "$f".gz && rm "$f";
        fi;
    done
}
_moveSbin ()
{
 
    if [ "${dontMoveSbin-}" = 1 ]; then
        return;
    fi;
    if [ ! -e "$prefix/sbin" -o -L "$prefix/sbin" ]; then
        return;
    fi;
    echo "moving $prefix/sbin/* to $prefix/bin";
    mkdir -p $prefix/bin;
    shopt -s dotglob;
    for i in $prefix/sbin/*;
    do
        mv "$i" $prefix/bin;
    done;
    shopt -u dotglob;
    rmdir $prefix/sbin;
    ln -s bin $prefix/sbin
}
_logHook ()
{
 
    if [[ -z ${NIX_LOG_FD-} ]]; then
        return;
    fi;
    local hookKind="$1";
    local hookExpr="$2";
    shift 2;
    if declare -F "$hookExpr" > /dev/null 2>&1; then
        nixTalkativeLog "calling '$hookKind' function hook '$hookExpr'" "$@";
    else
        if type -p "$hookExpr" > /dev/null; then
            nixTalkativeLog "sourcing '$hookKind' script hook '$hookExpr'";
        else
            if [[ "$hookExpr" != "_callImplicitHook"* ]]; then
                local exprToOutput;
                if [[ ${NIX_DEBUG:-0} -ge 5 ]]; then
                    exprToOutput="$hookExpr";
                else
                    local hookExprLine;
                    while IFS= read -r hookExprLine; do
                        hookExprLine="${hookExprLine#"${hookExprLine%%[![:space:]]*}"}";
                        if [[ -n "$hookExprLine" ]]; then
                            exprToOutput+="$hookExprLine\\n ";
                        fi;
                    done <<< "$hookExpr";
                    exprToOutput="${exprToOutput%%\\n }";
                fi;
                nixTalkativeLog "evaling '$hookKind' string hook '$exprToOutput'";
            fi;
        fi;
    fi
}
echoCmd ()
{
 
    printf "%s:" "$1";
    shift;
    printf ' %q' "$@";
    echo
}
fixupPhase ()
{
 
    local output;
    for output in $(getAllOutputNames);
    do
        if [ -e "${!output}" ]; then
            chmod -R u+w,u-s,g-s "${!output}";
        fi;
    done;
    runHook preFixup;
    local output;
    for output in $(getAllOutputNames);
    do
        prefix="${!output}" runHook fixupOutput;
    done;
    recordPropagatedDependencies;
    if [ -n "${setupHook:-}" ]; then
        mkdir -p "${!outputDev}/nix-support";
        substituteAll "$setupHook" "${!outputDev}/nix-support/setup-hook";
    fi;
    if [ -n "${setupHooks:-}" ]; then
        mkdir -p "${!outputDev}/nix-support";
        local hook;
        for hook in ${setupHooks[@]};
        do
            local content;
            consumeEntire content < "$hook";
            substituteAllStream content "file '$hook'" >> "${!outputDev}/nix-support/setup-hook";
            unset -v content;
        done;
        unset -v hook;
    fi;
    if [ -n "${propagatedUserEnvPkgs[*]:-}" ]; then
        mkdir -p "${!outputBin}/nix-support";
        printWords "${propagatedUserEnvPkgs[@]}" > "${!outputBin}/nix-support/propagated-user-env-packages";
    fi;
    runHook postFixup
}
patchPhase ()
{
 
    runHook prePatch;
    local -a patchesArray;
    concatTo patchesArray patches;
    local -a flagsArray;
    concatTo flagsArray patchFlags=-p1;
    for i in "${patchesArray[@]}";
    do
        echo "applying patch $i";
        local uncompress=cat;
        case "$i" in 
            *.gz)
                uncompress="gzip -d"
            ;;
            *.bz2)
                uncompress="bzip2 -d"
            ;;
            *.xz)
                uncompress="xz -d"
            ;;
            *.lzma)
                uncompress="lzma -d"
            ;;
        esac;
        $uncompress < "$i" 2>&1 | patch "${flagsArray[@]}";
    done;
    runHook postPatch
}
runPhase ()
{
 
    local curPhase="$*";
    if [[ "$curPhase" = unpackPhase && -n "${dontUnpack:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = patchPhase && -n "${dontPatch:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = configurePhase && -n "${dontConfigure:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = buildPhase && -n "${dontBuild:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = checkPhase && -z "${doCheck:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = installPhase && -n "${dontInstall:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = fixupPhase && -n "${dontFixup:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = installCheckPhase && -z "${doInstallCheck:-}" ]]; then
        return;
    fi;
    if [[ "$curPhase" = distPhase && -z "${doDist:-}" ]]; then
        return;
    fi;
    showPhaseHeader "$curPhase";
    dumpVars;
    local startTime endTime;
    startTime=$(date +"%s");
    eval "${!curPhase:-$curPhase}";
    endTime=$(date +"%s");
    showPhaseFooter "$curPhase" "$startTime" "$endTime";
    if [ "$curPhase" = unpackPhase ]; then
        [ -n "${sourceRoot:-}" ] && chmod +x -- "${sourceRoot}";
        cd -- "${sourceRoot:-.}";
    fi
}
_multioutConfig ()
{
 
    if [ "$(getAllOutputNames)" = "out" ] || [ -z "${setOutputFlags-1}" ]; then
        return;
    fi;
    if [ -z "${shareDocName:-}" ]; then
        local confScript="${configureScript:-}";
        if [ -z "$confScript" ] && [ -x ./configure ]; then
            confScript=./configure;
        fi;
        if [ -f "$confScript" ]; then
            local shareDocName="$(sed -n "s/^PACKAGE_TARNAME='\(.*\)'$/\1/p" < "$confScript")";
        fi;
        if [ -z "$shareDocName" ] || echo "$shareDocName" | grep -q '[^a-zA-Z0-9_-]'; then
            shareDocName="$(echo "$name" | sed 's/-[^a-zA-Z].*//')";
        fi;
    fi;
    prependToVar configureFlags --bindir="${!outputBin}"/bin --sbindir="${!outputBin}"/sbin --includedir="${!outputInclude}"/include --mandir="${!outputMan}"/share/man --infodir="${!outputInfo}"/share/info --docdir="${!outputDoc}"/share/doc/"${shareDocName}" --libdir="${!outputLib}"/lib --libexecdir="${!outputLib}"/libexec --localedir="${!outputLib}"/share/locale;
    prependToVar installFlags pkgconfigdir="${!outputDev}"/lib/pkgconfig m4datadir="${!outputDev}"/share/aclocal aclocaldir="${!outputDev}"/share/aclocal
}
stripHash ()
{
 
    local strippedName casematchOpt=0;
    strippedName="$(basename -- "$1")";
    shopt -q nocasematch && casematchOpt=1;
    shopt -u nocasematch;
    if [[ "$strippedName" =~ ^[a-z0-9]{32}- ]]; then
        echo "${strippedName:33}";
    else
        echo "$strippedName";
    fi;
    if (( casematchOpt )); then
        shopt -s nocasematch;
    fi
}
justBuildPhase ()
{
 
    runHook preBuild;
    local flagsArray=();
    concatTo flagsArray justFlags justFlagsArray;
    echoCmd 'build flags' "${flagsArray[@]}";
    just "${flagsArray[@]}";
    runHook postBuild
}
prependToVar ()
{
 
    local -n nameref="$1";
    local useArray type;
    if [ -n "$__structuredAttrs" ]; then
        useArray=true;
    else
        useArray=false;
    fi;
    if type=$(declare -p "$1" 2> /dev/null); then
        case "${type#* }" in 
            -A*)
                echo "prependToVar(): ERROR: trying to use prependToVar on an associative array." 1>&2;
                return 1
            ;;
            -a*)
                useArray=true
            ;;
            *)
                useArray=false
            ;;
        esac;
    fi;
    shift;
    if $useArray; then
        nameref=("$@" ${nameref+"${nameref[@]}"});
    else
        nameref="$* ${nameref-}";
    fi
}
substituteAllStream ()
{
 
    local -a args=();
    _allFlags;
    substituteStream "$1" "$2" "${args[@]}"
}
substituteStream ()
{
 
    local var=$1;
    local description=$2;
    shift 2;
    while (( "$#" )); do
        local replace_mode="$1";
        case "$1" in 
            --replace)
                if ! "$_substituteStream_has_warned_replace_deprecation"; then
                    echo "substituteStream() in derivation $name: WARNING: '--replace' is deprecated, use --replace-{fail,warn,quiet}. ($description)" 1>&2;
                    _substituteStream_has_warned_replace_deprecation=true;
                fi;
                replace_mode='--replace-warn'
            ;&
            --replace-quiet | --replace-warn | --replace-fail)
                pattern="$2";
                replacement="$3";
                shift 3;
                if ! [[ "${!var}" == *"$pattern"* ]]; then
                    if [ "$replace_mode" == --replace-warn ]; then
                        printf "substituteStream() in derivation $name: WARNING: pattern %q doesn't match anything in %s\n" "$pattern" "$description" 1>&2;
                    else
                        if [ "$replace_mode" == --replace-fail ]; then
                            printf "substituteStream() in derivation $name: ERROR: pattern %q doesn't match anything in %s\n" "$pattern" "$description" 1>&2;
                            return 1;
                        fi;
                    fi;
                fi;
                eval "$var"'=${'"$var"'//"$pattern"/"$replacement"}'
            ;;
            --subst-var)
                local varName="$2";
                shift 2;
                if ! [[ "$varName" =~ ^[a-zA-Z_][a-zA-Z0-9_]*$ ]]; then
                    echo "substituteStream() in derivation $name: ERROR: substitution variables must be valid Bash names, \"$varName\" isn't." 1>&2;
                    return 1;
                fi;
                if [ -z ${!varName+x} ]; then
                    echo "substituteStream() in derivation $name: ERROR: variable \$$varName is unset" 1>&2;
                    return 1;
                fi;
                pattern="@$varName@";
                replacement="${!varName}";
                eval "$var"'=${'"$var"'//"$pattern"/"$replacement"}'
            ;;
            --subst-var-by)
                pattern="@$2@";
                replacement="$3";
                eval "$var"'=${'"$var"'//"$pattern"/"$replacement"}';
                shift 3
            ;;
            *)
                echo "substituteStream() in derivation $name: ERROR: Invalid command line argument: $1" 1>&2;
                return 1
            ;;
        esac;
    done;
    printf "%s" "${!var}"
}
_eval ()
{
 
    if declare -F "$1" > /dev/null 2>&1; then
        "$@";
    else
        eval "$1";
    fi
}
substituteInPlace ()
{
 
    local -a fileNames=();
    for arg in "$@";
    do
        if [[ "$arg" = "--"* ]]; then
            break;
        fi;
        fileNames+=("$arg");
        shift;
    done;
    if ! [[ "${#fileNames[@]}" -gt 0 ]]; then
        echo "substituteInPlace called without any files to operate on (files must come before options!)" 1>&2;
        return 1;
    fi;
    for file in "${fileNames[@]}";
    do
        substitute "$file" "$file" "$@";
    done
}
noBrokenSymlinksInAllOutputs ()
{
 
    if [[ -z ${dontCheckForBrokenSymlinks-} ]]; then
        for output in $(getAllOutputNames);
        do
            noBrokenSymlinks "${!output}";
        done;
    fi
}
_moveToShare ()
{
 
    if [ -n "$__structuredAttrs" ]; then
        if [ -z "${forceShare-}" ]; then
            forceShare=(man doc info);
        fi;
    else
        forceShare=(${forceShare:-man doc info});
    fi;
    if [[ -z "$out" ]]; then
        return;
    fi;
    for d in "${forceShare[@]}";
    do
        if [ -d "$out/$d" ]; then
            if [ -d "$out/share/$d" ]; then
                echo "both $d/ and share/$d/ exist!";
            else
                echo "moving $out/$d to $out/share/$d";
                mkdir -p $out/share;
                mv $out/$d $out/share/;
            fi;
        fi;
    done
}
substitute ()
{
 
    local input="$1";
    local output="$2";
    shift 2;
    if [ ! -f "$input" ]; then
        echo "substitute(): ERROR: file '$input' does not exist" 1>&2;
        return 1;
    fi;
    local content;
    consumeEntire content < "$input";
    if [ -e "$output" ]; then
        chmod +w "$output";
    fi;
    substituteStream content "file '$input'" "$@" > "$output"
}
definePhases ()
{
 
    if [ -z "${phases[*]:-}" ]; then
        phases="${prePhases[*]:-} unpackPhase patchPhase ${preConfigurePhases[*]:-}             configurePhase ${preBuildPhases[*]:-} buildPhase checkPhase             ${preInstallPhases[*]:-} installPhase ${preFixupPhases[*]:-} fixupPhase installCheckPhase             ${preDistPhases[*]:-} distPhase ${postPhases[*]:-}";
    fi
}
updateSourceDateEpoch ()
{
 
    local path="$1";
    [[ $path == -* ]] && path="./$path";
    local -a res=($(find "$path" -type f -not -newer "$NIX_BUILD_TOP/.." -printf '%T@ "%p"\0' | sort -n --zero-terminated | tail -n1 --zero-terminated | head -c -1));
    local time="${res[0]//\.[0-9]*/}";
    local newestFile="${res[1]}";
    if [ "${time:-0}" -gt "$SOURCE_DATE_EPOCH" ]; then
        echo "setting SOURCE_DATE_EPOCH to timestamp $time of file $newestFile";
        export SOURCE_DATE_EPOCH="$time";
        local now="$(date +%s)";
        if [ "$time" -gt $((now - 60)) ]; then
            echo "warning: file $newestFile may be generated; SOURCE_DATE_EPOCH may be non-deterministic";
        fi;
    fi
}
dropIconThemeCache ()
{
 
    if [[ -z "${dontDropIconThemeCache:-}" ]]; then
        local icondir="${out:?}/share/icons";
        if [[ -d "${icondir}" ]]; then
            find "${icondir}" -name 'icon-theme.cache' -print0 | while IFS= read -r -d '' file; do
                echo "Removing ${file}";
                rm -f "${file}";
            done;
        fi;
    fi
}
distPhase ()
{
 
    runHook preDist;
    local flagsArray=();
    concatTo flagsArray distFlags distFlagsArray distTarget=dist;
    echo 'dist flags: %q' "${flagsArray[@]}";
    make ${makefile:+-f $makefile} "${flagsArray[@]}";
    if [ "${dontCopyDist:-0}" != 1 ]; then
        mkdir -p "$out/tarballs";
        cp -pvd ${tarballs[*]:-*.tar.gz} "$out/tarballs";
    fi;
    runHook postDist
}
patchShebangs ()
{
 
    local pathName;
    local update=false;
    while [[ $# -gt 0 ]]; do
        case "$1" in 
            --host)
                pathName=HOST_PATH;
                shift
            ;;
            --build)
                pathName=PATH;
                shift
            ;;
            --update)
                update=true;
                shift
            ;;
            --)
                shift;
                break
            ;;
            -* | --*)
                echo "Unknown option $1 supplied to patchShebangs" 1>&2;
                return 1
            ;;
            *)
                break
            ;;
        esac;
    done;
    echo "patching script interpreter paths in $@";
    local f;
    local oldPath;
    local newPath;
    local arg0;
    local args;
    local oldInterpreterLine;
    local newInterpreterLine;
    if [[ $# -eq 0 ]]; then
        echo "No arguments supplied to patchShebangs" 1>&2;
        return 0;
    fi;
    local f;
    while IFS= read -r -d '' f; do
        isScript "$f" || continue;
        read -r oldInterpreterLine < "$f" || [ "$oldInterpreterLine" ];
        read -r oldPath arg0 args <<< "${oldInterpreterLine:2}";
        if [[ -z "${pathName:-}" ]]; then
            if [[ -n $strictDeps && $f == "$NIX_STORE"* ]]; then
                pathName=HOST_PATH;
            else
                pathName=PATH;
            fi;
        fi;
        if [[ "$oldPath" == *"/bin/env" ]]; then
            if [[ $arg0 == "-S" ]]; then
                arg0=${args%% *};
                [[ "$args" == *" "* ]] && args=${args#* } || args=;
                newPath="$(PATH="${!pathName}" type -P "env" || true)";
                args="-S $(PATH="${!pathName}" type -P "$arg0" || true) $args";
            else
                if [[ $arg0 == "-"* || $arg0 == *"="* ]]; then
                    echo "$f: unsupported interpreter directive \"$oldInterpreterLine\" (set dontPatchShebangs=1 and handle shebang patching yourself)" 1>&2;
                    exit 1;
                else
                    newPath="$(PATH="${!pathName}" type -P "$arg0" || true)";
                fi;
            fi;
        else
            if [[ -z $oldPath ]]; then
                oldPath="/bin/sh";
            fi;
            newPath="$(PATH="${!pathName}" type -P "$(basename "$oldPath")" || true)";
            args="$arg0 $args";
        fi;
        newInterpreterLine="$newPath $args";
        newInterpreterLine=${newInterpreterLine%${newInterpreterLine##*[![:space:]]}};
        if [[ -n "$oldPath" && ( "$update" == true || "${oldPath:0:${#NIX_STORE}}" != "$NIX_STORE" ) ]]; then
            if [[ -n "$newPath" && "$newPath" != "$oldPath" ]]; then
                echo "$f: interpreter directive changed from \"$oldInterpreterLine\" to \"$newInterpreterLine\"";
                escapedInterpreterLine=${newInterpreterLine//\\/\\\\};
                timestamp=$(stat --printf "%y" "$f");
                tmpFile=$(mktemp -t patchShebangs.XXXXXXXXXX);
                sed -e "1 s|.*|#\!$escapedInterpreterLine|" "$f" > "$tmpFile";
                local restoreReadOnly;
                if [[ ! -w "$f" ]]; then
                    chmod +w "$f";
                    restoreReadOnly=true;
                fi;
                cat "$tmpFile" > "$f";
                rm "$tmpFile";
                if [[ -n "${restoreReadOnly:-}" ]]; then
                    chmod -w "$f";
                fi;
                touch --date "$timestamp" "$f";
            fi;
        fi;
    done < <(find "$@" -type f -perm -0100 -print0)
}
isMachO ()
{
 
    local fn="$1";
    local fd;
    local magic;
    exec {fd}< "$fn";
    LANG=C read -r -n 4 -u "$fd" magic;
    exec {fd}>&-;
    if [[ "$magic" = $(echo -ne "\xfe\xed\xfa\xcf") || "$magic" = $(echo -ne "\xcf\xfa\xed\xfe") ]]; then
        return 0;
    else
        if [[ "$magic" = $(echo -ne "\xfe\xed\xfa\xce") || "$magic" = $(echo -ne "\xce\xfa\xed\xfe") ]]; then
            return 0;
        else
            if [[ "$magic" = $(echo -ne "\xca\xfe\xba\xbe") || "$magic" = $(echo -ne "\xbe\xba\xfe\xca") ]]; then
                return 0;
            else
                return 1;
            fi;
        fi;
    fi
}
printLines ()
{
 
    (( "$#" > 0 )) || return 0;
    printf '%s\n' "$@"
}
make_glib_find_gsettings_schemas ()
{
 
    for maybe_dir in "$1"/share/gsettings-schemas/*;
    do
        if [[ -d "$maybe_dir/glib-2.0/schemas" ]]; then
            addToSearchPath GSETTINGS_SCHEMAS_PATH "$maybe_dir";
        fi;
    done
}
nixInfoLog ()
{
 
    _nixLogWithLevel 3 "$*"
}
_pruneLibtoolFiles ()
{
 
    if [ "${dontPruneLibtoolFiles-}" ] || [ ! -e "$prefix" ]; then
        return;
    fi;
    find "$prefix" -type f -name '*.la' -exec grep -q '^# Generated by .*libtool' {} \; -exec grep -q "^old_library=''" {} \; -exec sed -i {} -e "/^dependency_libs='[^']/ c dependency_libs='' #pruned" \;
}
bintoolsWrapper_addLDVars ()
{
 
    local role_post;
    getHostRoleEnvHook;
    if [[ -d "$1/lib64" && ! -L "$1/lib64" ]]; then
        export NIX_LDFLAGS${role_post}+=" -L$1/lib64";
    fi;
    if [[ -d "$1/lib" ]]; then
        local -a glob=($1/lib/lib*);
        if [ "${#glob[*]}" -gt 0 ]; then
            export NIX_LDFLAGS${role_post}+=" -L$1/lib";
        fi;
    fi
}
checkPhase ()
{
 
    runHook preCheck;
    if [[ -z "${foundMakefile:-}" ]]; then
        echo "no Makefile or custom checkPhase, doing nothing";
        runHook postCheck;
        return;
    fi;
    if [[ -z "${checkTarget:-}" ]]; then
        if make -n ${makefile:+-f $makefile} check > /dev/null 2>&1; then
            checkTarget="check";
        else
            if make -n ${makefile:+-f $makefile} test > /dev/null 2>&1; then
                checkTarget="test";
            fi;
        fi;
    fi;
    if [[ -z "${checkTarget:-}" ]]; then
        echo "no check/test target in ${makefile:-Makefile}, doing nothing";
    else
        local flagsArray=(${enableParallelChecking:+-j${NIX_BUILD_CORES}} SHELL="$SHELL");
        concatTo flagsArray makeFlags makeFlagsArray checkFlags=VERBOSE=y checkFlagsArray checkTarget;
        echoCmd 'check flags' "${flagsArray[@]}";
        make ${makefile:+-f $makefile} "${flagsArray[@]}";
        unset flagsArray;
    fi;
    runHook postCheck
}
getHostRoleEnvHook ()
{
 
    getRole "$depHostOffset"
}
_nixLogWithLevel ()
{
 
    [[ -z ${NIX_LOG_FD-} || ${NIX_DEBUG:-0} -lt ${1:?} ]] && return 0;
    local logLevel;
    case "${1:?}" in 
        0)
            logLevel=ERROR
        ;;
        1)
            logLevel=WARN
        ;;
        2)
            logLevel=NOTICE
        ;;
        3)
            logLevel=INFO
        ;;
        4)
            logLevel=TALKATIVE
        ;;
        5)
            logLevel=CHATTY
        ;;
        6)
            logLevel=DEBUG
        ;;
        7)
            logLevel=VOMIT
        ;;
        *)
            echo "_nixLogWithLevel: called with invalid log level: ${1:?}" >&"$NIX_LOG_FD";
            return 1
        ;;
    esac;
    local callerName="${FUNCNAME[2]}";
    if [[ $callerName == "_callImplicitHook" ]]; then
        callerName="${hookName:?}";
    fi;
    printf "%s: %s: %s\n" "$logLevel" "$callerName" "${2:?}" >&"$NIX_LOG_FD"
}
mapOffset ()
{
 
    local -r inputOffset="$1";
    local -n outputOffset="$2";
    if (( inputOffset <= 0 )); then
        outputOffset=$((inputOffset + hostOffset));
    else
        outputOffset=$((inputOffset - 1 + targetOffset));
    fi
}
installCheckPhase ()
{
 
    runHook preInstallCheck;
    if [[ -z "${foundMakefile:-}" ]]; then
        echo "no Makefile or custom installCheckPhase, doing nothing";
    else
        if [[ -z "${installCheckTarget:-}" ]] && ! make -n ${makefile:+-f $makefile} "${installCheckTarget:-installcheck}" > /dev/null 2>&1; then
            echo "no installcheck target in ${makefile:-Makefile}, doing nothing";
        else
            local flagsArray=(${enableParallelChecking:+-j${NIX_BUILD_CORES}} SHELL="$SHELL");
            concatTo flagsArray makeFlags makeFlagsArray installCheckFlags installCheckFlagsArray installCheckTarget=installcheck;
            echoCmd 'installcheck flags' "${flagsArray[@]}";
            make ${makefile:+-f $makefile} "${flagsArray[@]}";
            unset flagsArray;
        fi;
    fi;
    runHook postInstallCheck
}
justCheckPhase ()
{
 
    runHook preCheck;
    if [ -z "${checkTarget:-}" ]; then
        if just -n test > /dev/null 2>&1; then
            checkTarget="test";
        fi;
    fi;
    if [ -z "${checkTarget:-}" ]; then
        echo "no test target found in just, doing nothing";
    else
        local flagsArray=();
        concatTo flagsArray justFlags justFlagsArray checkTarget;
        echoCmd 'check flags' "${flagsArray[@]}";
        just "${flagsArray[@]}";
    fi;
    runHook postCheck
}
fixLibtool ()
{
 
    local search_path;
    for flag in $NIX_LDFLAGS;
    do
        case $flag in 
            -L*)
                search_path+=" ${flag#-L}"
            ;;
        esac;
    done;
    sed -i "$1" -e "s^eval \(sys_lib_search_path=\).*^\1'${search_path:-}'^" -e 's^eval sys_lib_.+search_path=.*^^'
}
activatePackage ()
{
 
    local pkg="$1";
    local -r hostOffset="$2";
    local -r targetOffset="$3";
    (( hostOffset <= targetOffset )) || exit 1;
    if [ -f "$pkg" ]; then
        nixTalkativeLog "sourcing setup hook '$pkg'";
        source "$pkg";
    fi;
    if [[ -z "${strictDeps-}" || "$hostOffset" -le -1 ]]; then
        addToSearchPath _PATH "$pkg/bin";
    fi;
    if (( hostOffset <= -1 )); then
        addToSearchPath _XDG_DATA_DIRS "$pkg/share";
    fi;
    if [[ "$hostOffset" -eq 0 && -d "$pkg/bin" ]]; then
        addToSearchPath _HOST_PATH "$pkg/bin";
    fi;
    if [[ -f "$pkg/nix-support/setup-hook" ]]; then
        nixTalkativeLog "sourcing setup hook '$pkg/nix-support/setup-hook'";
        source "$pkg/nix-support/setup-hook";
    fi
}
getTargetRoleWrapper ()
{
 
    case $targetOffset in 
        -1)
            export NIX_PKG_CONFIG_WRAPPER_TARGET_BUILD_x86_64_unknown_linux_gnu=1
        ;;
        0)
            export NIX_PKG_CONFIG_WRAPPER_TARGET_HOST_x86_64_unknown_linux_gnu=1
        ;;
        1)
            export NIX_PKG_CONFIG_WRAPPER_TARGET_TARGET_x86_64_unknown_linux_gnu=1
        ;;
        *)
            echo "pkg-config-role-hook: used as improper sort of dependency" 1>&2;
            return 1
        ;;
    esac
}
_gtkCleanImmodulesCache ()
{
 
    local f="${prefix:?}/lib/gtk-3.0/3.0.0/immodules.cache";
    if [ -f "$f" ]; then
        sed 's|Created by .*bin/gtk-query-|Created by bin/gtk-query-|' -i "$f";
    fi
}
addPkgToClassPath ()
{
 
    local jar;
    for jar in $1/share/java/*.jar;
    do
        export CLASSPATH=''${CLASSPATH-}''${CLASSPATH:+:}''${jar};
    done
}
buildPhase ()
{
 
    runHook preBuild;
    if [[ -z "${makeFlags-}" && -z "${makefile:-}" && ! ( -e Makefile || -e makefile || -e GNUmakefile ) ]]; then
        echo "no Makefile or custom buildPhase, doing nothing";
    else
        foundMakefile=1;
        local flagsArray=(${enableParallelBuilding:+-j${NIX_BUILD_CORES}} SHELL="$SHELL");
        concatTo flagsArray makeFlags makeFlagsArray buildFlags buildFlagsArray;
        echoCmd 'build flags' "${flagsArray[@]}";
        make ${makefile:+-f $makefile} "${flagsArray[@]}";
        unset flagsArray;
    fi;
    runHook postBuild
}
addToSearchPathWithCustomDelimiter ()
{
 
    local delimiter="$1";
    local varName="$2";
    local dir="$3";
    if [[ -d "$dir" && "${!varName:+${delimiter}${!varName}${delimiter}}" != *"${delimiter}${dir}${delimiter}"* ]]; then
        export "${varName}=${!varName:+${!varName}${delimiter}}${dir}";
    fi
}
_doStrip ()
{
 
    local -ra flags=(dontStripHost dontStripTarget);
    local -ra debugDirs=(stripDebugList stripDebugListTarget);
    local -ra allDirs=(stripAllList stripAllListTarget);
    local -ra stripCmds=(STRIP STRIP_FOR_TARGET);
    local -ra ranlibCmds=(RANLIB RANLIB_FOR_TARGET);
    stripDebugList=${stripDebugList[*]:-lib lib32 lib64 libexec bin sbin Applications Library/Frameworks};
    stripDebugListTarget=${stripDebugListTarget[*]:-};
    stripAllList=${stripAllList[*]:-};
    stripAllListTarget=${stripAllListTarget[*]:-};
    local i;
    for i in ${!stripCmds[@]};
    do
        local -n flag="${flags[$i]}";
        local -n debugDirList="${debugDirs[$i]}";
        local -n allDirList="${allDirs[$i]}";
        local -n stripCmd="${stripCmds[$i]}";
        local -n ranlibCmd="${ranlibCmds[$i]}";
        if [[ -n "${dontStrip-}" || -n "${flag-}" ]] || ! type -f "${stripCmd-}" 2> /dev/null 1>&2; then
            continue;
        fi;
        stripDirs "$stripCmd" "$ranlibCmd" "$debugDirList" "${stripDebugFlags[*]:--S -p}";
        stripDirs "$stripCmd" "$ranlibCmd" "$allDirList" "${stripAllFlags[*]:--s -p}";
    done
}
gettextDataDirsHook ()
{
 
    getHostRoleEnvHook;
    if [ -d "$1/share/gettext" ]; then
        addToSearchPath "GETTEXTDATADIRS${role_post}" "$1/share/gettext";
    fi
}
nixChattyLog ()
{
 
    _nixLogWithLevel 5 "$*"
}
nixLog ()
{
 
    [[ -z ${NIX_LOG_FD-} ]] && return 0;
    local callerName="${FUNCNAME[1]}";
    if [[ $callerName == "_callImplicitHook" ]]; then
        callerName="${hookName:?}";
    fi;
    printf "%s: %s\n" "$callerName" "$*" >&"$NIX_LOG_FD"
}
nixNoticeLog ()
{
 
    _nixLogWithLevel 2 "$*"
}
nixWarnLog ()
{
 
    _nixLogWithLevel 1 "$*"
}
printWords ()
{
 
    (( "$#" > 0 )) || return 0;
    printf '%s ' "$@"
}
concatStringsSep ()
{
 
    local sep="$1";
    local name="$2";
    local type oldifs;
    if type=$(declare -p "$name" 2> /dev/null); then
        local -n nameref="$name";
        case "${type#* }" in 
            -A*)
                echo "concatStringsSep(): ERROR: trying to use concatStringsSep on an associative array." 1>&2;
                return 1
            ;;
            -a*)
                local IFS="$(printf '\036')"
            ;;
            *)
                local IFS=" "
            ;;
        esac;
        local ifs_separated="${nameref[*]}";
        echo -n "${ifs_separated//"$IFS"/"$sep"}";
    fi
}
runHook ()
{
 
    local hookName="$1";
    shift;
    local hooksSlice="${hookName%Hook}Hooks[@]";
    local hook;
    for hook in "_callImplicitHook 0 $hookName" ${!hooksSlice+"${!hooksSlice}"};
    do
        _logHook "$hookName" "$hook" "$@";
        _eval "$hook" "$@";
    done;
    return 0
}
unpackFile ()
{
 
    curSrc="$1";
    echo "unpacking source archive $curSrc";
    if ! runOneHook unpackCmd "$curSrc"; then
        echo "do not know how to unpack source archive $curSrc";
        exit 1;
    fi
}
runOneHook ()
{
 
    local hookName="$1";
    shift;
    local hooksSlice="${hookName%Hook}Hooks[@]";
    local hook ret=1;
    for hook in "_callImplicitHook 1 $hookName" ${!hooksSlice+"${!hooksSlice}"};
    do
        _logHook "$hookName" "$hook" "$@";
        if _eval "$hook" "$@"; then
            ret=0;
            break;
        fi;
    done;
    return "$ret"
}
_allFlags ()
{
 
    export system pname name version;
    while IFS='' read -r varName; do
        nixTalkativeLog "@${varName}@ -> ${!varName}";
        args+=("--subst-var" "$varName");
    done < <(awk 'BEGIN { for (v in ENVIRON) if (v ~ /^[a-z][a-zA-Z0-9_]*$/) print v }')
}
pkgConfigWrapper_addPkgConfigPath ()
{
 
    local role_post;
    getHostRoleEnvHook;
    addToSearchPath "PKG_CONFIG_PATH${role_post}" "$1/lib/pkgconfig";
    addToSearchPath "PKG_CONFIG_PATH${role_post}" "$1/share/pkgconfig"
}
_moveLib64 ()
{
 
    if [ "${dontMoveLib64-}" = 1 ]; then
        return;
    fi;
    if [ ! -e "$prefix/lib64" -o -L "$prefix/lib64" ]; then
        return;
    fi;
    echo "moving $prefix/lib64/* to $prefix/lib";
    mkdir -p $prefix/lib;
    shopt -s dotglob;
    for i in $prefix/lib64/*;
    do
        mv --no-clobber "$i" $prefix/lib;
    done;
    shopt -u dotglob;
    rmdir $prefix/lib64;
    ln -s lib $prefix/lib64
}
findInputs ()
{
 
    local -r pkg="$1";
    local -r hostOffset="$2";
    local -r targetOffset="$3";
    (( hostOffset <= targetOffset )) || exit 1;
    local varVar="${pkgAccumVarVars[hostOffset + 1]}";
    local varRef="$varVar[$((targetOffset - hostOffset))]";
    local var="${!varRef}";
    unset -v varVar varRef;
    local varSlice="$var[*]";
    case " ${!varSlice-} " in 
        *" $pkg "*)
            return 0
        ;;
    esac;
    unset -v varSlice;
    eval "$var"'+=("$pkg")';
    if ! [ -e "$pkg" ]; then
        echo "build input $pkg does not exist" 1>&2;
        exit 1;
    fi;
    function mapOffset () 
    { 
        local -r inputOffset="$1";
        local -n outputOffset="$2";
        if (( inputOffset <= 0 )); then
            outputOffset=$((inputOffset + hostOffset));
        else
            outputOffset=$((inputOffset - 1 + targetOffset));
        fi
    };
    local relHostOffset;
    for relHostOffset in "${allPlatOffsets[@]}";
    do
        local files="${propagatedDepFilesVars[relHostOffset + 1]}";
        local hostOffsetNext;
        mapOffset "$relHostOffset" hostOffsetNext;
        (( -1 <= hostOffsetNext && hostOffsetNext <= 1 )) || continue;
        local relTargetOffset;
        for relTargetOffset in "${allPlatOffsets[@]}";
        do
            (( "$relHostOffset" <= "$relTargetOffset" )) || continue;
            local fileRef="${files}[$relTargetOffset - $relHostOffset]";
            local file="${!fileRef}";
            unset -v fileRef;
            local targetOffsetNext;
            mapOffset "$relTargetOffset" targetOffsetNext;
            (( -1 <= hostOffsetNext && hostOffsetNext <= 1 )) || continue;
            [[ -f "$pkg/nix-support/$file" ]] || continue;
            local pkgNext;
            read -r -d '' pkgNext < "$pkg/nix-support/$file" || true;
            for pkgNext in $pkgNext;
            do
                findInputs "$pkgNext" "$hostOffsetNext" "$targetOffsetNext";
            done;
        done;
    done
}
getTargetRole ()
{
 
    getRole "$targetOffset"
}
substituteAllInPlace ()
{
 
    local fileName="$1";
    shift;
    substituteAll "$fileName" "$fileName" "$@"
}
_assignFirst ()
{
 
    local varName="$1";
    local _var;
    local REMOVE=REMOVE;
    shift;
    for _var in "$@";
    do
        if [ -n "${!_var-}" ]; then
            eval "${varName}"="${_var}";
            return;
        fi;
    done;
    echo;
    echo "error: _assignFirst: could not find a non-empty variable whose name to assign to ${varName}.";
    echo "       The following variables were all unset or empty:";
    echo "           $*";
    if [ -z "${out:-}" ]; then
        echo '       If you do not want an "out" output in your derivation, make sure to define';
        echo '       the other specific required outputs. This can be achieved by picking one';
        echo "       of the above as an output.";
        echo '       You do not have to remove "out" if you want to have a different default';
        echo '       output, because the first output is taken as a default.';
        echo;
    fi;
    return 1
}
_updateSourceDateEpochFromSourceRoot ()
{
 
    if [ -n "$sourceRoot" ]; then
        updateSourceDateEpoch "$sourceRoot";
    fi
}
_callImplicitHook ()
{
 
    local def="$1";
    local hookName="$2";
    if declare -F "$hookName" > /dev/null; then
        nixTalkativeLog "calling implicit '$hookName' function hook";
        "$hookName";
    else
        if type -p "$hookName" > /dev/null; then
            nixTalkativeLog "sourcing implicit '$hookName' script hook";
            source "$hookName";
        else
            if [ -n "${!hookName:-}" ]; then
                nixTalkativeLog "evaling implicit '$hookName' string hook";
                eval "${!hookName}";
            else
                return "$def";
            fi;
        fi;
    fi
}
addNodePath ()
{
 
    addToSearchPath NODE_PATH "$1/lib/node_modules"
}
printPhases ()
{
 
    definePhases;
    local phase;
    for phase in ${phases[*]};
    do
        printf '%s\n' "$phase";
    done
}
showPhaseFooter ()
{
 
    local phase="$1";
    local startTime="$2";
    local endTime="$3";
    local delta=$(( endTime - startTime ));
    (( delta < 30 )) && return;
    local H=$((delta/3600));
    local M=$((delta%3600/60));
    local S=$((delta%60));
    echo -n "$phase completed in ";
    (( H > 0 )) && echo -n "$H hours ";
    (( M > 0 )) && echo -n "$M minutes ";
    echo "$S seconds"
}
findGdkPixbufLoaders ()
{
 
    local loadersCache="$1/lib/gdk-pixbuf-2.0/2.10.0/loaders.cache";
    if [[ -f "$loadersCache" ]]; then
        if [[ -f "${GDK_PIXBUF_MODULE_FILE-}" ]]; then
            if (( "$(cat "$loadersCache" | wc -l)" > "$(cat "$GDK_PIXBUF_MODULE_FILE" | wc -l)" )); then
                export GDK_PIXBUF_MODULE_FILE="$loadersCache";
            fi;
        else
            export GDK_PIXBUF_MODULE_FILE="$loadersCache";
        fi;
    fi
}
genericBuild ()
{
 
    export GZIP_NO_TIMESTAMPS=1;
    if [ -f "${buildCommandPath:-}" ]; then
        source "$buildCommandPath";
        return;
    fi;
    if [ -n "${buildCommand:-}" ]; then
        eval "$buildCommand";
        return;
    fi;
    definePhases;
    for curPhase in ${phases[*]};
    do
        runPhase "$curPhase";
    done
}
glibPreInstallPhase ()
{
 
    makeFlagsArray+=("gsettingsschemadir=${!outputLib}/share/gsettings-schemas/$name/glib-2.0/schemas/")
}
showPhaseHeader ()
{
 
    local phase="$1";
    echo "Running phase: $phase";
    if [[ -z ${NIX_LOG_FD-} ]]; then
        return;
    fi;
    printf "@nix { \"action\": \"setPhase\", \"phase\": \"%s\" }\n" "$phase" >&"$NIX_LOG_FD"
}
PATH="$PATH${nix_saved_PATH:+:$nix_saved_PATH}"
XDG_DATA_DIRS="$XDG_DATA_DIRS${nix_saved_XDG_DATA_DIRS:+:$nix_saved_XDG_DATA_DIRS}"

eval "${shellHook:-}"
shopt -s expand_aliases

eval "set --; exec $1"
