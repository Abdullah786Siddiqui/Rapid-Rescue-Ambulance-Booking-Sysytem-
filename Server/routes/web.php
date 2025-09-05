<?php

use App\Events\PrivateChannelEvent;
use App\Events\PublicChannelEvent;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});



Route::get('test',function(){
    event(new PrivateChannelEvent('hello from web.php',1));
    event(new PublicChannelEvent('hello'));
    return 'done';

});