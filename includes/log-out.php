<?php
session_start();
session_unset();    // تفريغ جميع المتغيرات في الجلسة
session_destroy();  // تدمير الجلسة

header("Location: ../login/index.html");  // إعادة توجيه لصفحة الدخول
exit;
