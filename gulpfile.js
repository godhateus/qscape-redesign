const { src, dest, watch, series, parallel } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const plumber = require('gulp-plumber');
const autoprefixer = require('gulp-autoprefixer').default;
const cleanCSS = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const browserSync = require('browser-sync').create();
const fileinclude = require('gulp-file-include');
const { deleteAsync } = require('del');
const rename = require('gulp-rename');


const paths = {
    html: {
        src: 'src/html/**/*.html',
        dest: 'dist/'
    },
    scss: {
        src: 'src/scss/**/*.scss',
        dest: 'dist/css/'
    },
    js: {
        src: 'src/js/**/*.js',
        dest: 'dist/js/'
    },
    assets: {
        src: 'src/assets/**/*.*',
        dest: 'dist/assets/'
    }
};


function clean() {
    return deleteAsync(['dist']);
}


function html() {
    return src(paths.html.src)
        .pipe(plumber())
        .pipe(fileinclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(dest(paths.html.dest))
        .pipe(browserSync.stream());
}


function styles() {
    return src('src/scss/main.scss')
        .pipe(plumber())
        .pipe(sourcemaps.init())
        .pipe(sass().on('error', sass.logError))
        .pipe(autoprefixer({
            cascade: false
        }))
        .pipe(cleanCSS({
            level: 2
        }))
        .pipe(rename({
            suffix: '.min'
        }))
        .pipe(sourcemaps.write('.'))
        .pipe(dest(paths.scss.dest))
        .pipe(browserSync.stream());
}

function scripts() {
    return src(paths.js.src)
        .pipe(plumber())
        .pipe(dest(paths.js.dest))
        .pipe(browserSync.stream());
}

function assets() {
    return src(paths.assets.src, { 
        encoding: false,
        removeBOM: false
    })
    .pipe(dest(paths.assets.dest))
    .pipe(browserSync.stream());
}


function serve(done) {
    browserSync.init({
        server: {
            baseDir: './dist'
        },
        port: 3000,
        open: true,
        notify: false
    });


    watch(paths.html.src, html);
    watch(paths.scss.src, styles);
    watch(paths.js.src, scripts);
    watch(paths.assets.src, assets);

    done();
}


exports.clean = clean;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.assets = assets;
exports.serve = serve;

exports.build = series(clean, parallel(html, styles, scripts, assets));


exports.default = series(clean, parallel(html, styles, scripts, assets), serve);