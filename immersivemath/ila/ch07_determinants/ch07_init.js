///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2013-2015 Jacob Ström, Kalle Åstrom, and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...


function fCH7_InitFundamentalMatrix(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("fundamental_matrix_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

//    illustration = new SamIllustration3DObj(canvas, -2.5, -2.0, +2.5, +2.0, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    var aspect_ratio = 121.0/81.0;
//    illustration = new SamIllustration3DObj(canvas, -1936.0, -1296.0, +1936.0, +1296.0, false, -1936.0, -1296.0, 1936.0, 1296.0, 1.0);
    illustration = new SamIllustration3DObj(canvas, -1936.0, -1296.0-200, +1936.0, +1296.0-200, false, -1936.0, -1296.0-200, 1936.0, 1296.0-200, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var half_height = 648.0;


    var img_origin_left = illustration.fLazyAdd2DPoint(-1936.0, 1296.0-half_height, false);
    illustration.fAddImage("castle_left.jpg", img_origin_left, 0.5, 0.5);

    var img_origin_right = illustration.fLazyAdd2DPoint(0, 1296-half_height, false);
    illustration.fAddImage("castle_right.jpg", img_origin_right, 0.5, 0.5);

    var left_point  = illustration.fLazyAdd2DPoint(-1936.0/2, 0, true);
    var right_point  = illustration.fLazyAdd2DPoint(1936.0/2, 0, true);

    var left_point_print = illustration.fAdd2DCirclePixelRadius(left_point, 10, 3, RED_COLOR, LIGHT_YELLOW_COLOR, false);
    illustration.fSetVisibilityBooleans(left_point_print, [true, true, false]);

    var right_point_print = illustration.fAdd2DCirclePixelRadius(right_point, 10, 3, RED_COLOR, LIGHT_YELLOW_COLOR, false);
    illustration.fSetVisibilityBooleans(right_point_print, [true, true, false]);

    var offset_height = illustration.fAdd1DPoint(half_height, false);
    var offset_left = illustration.fAdd1DPoint(1936.0, false);
    var one_thousandth = illustration.fAdd1DPoint(1.0/1000.0, false);
    var left_point_coords = illustration.fGet1DIndicesFrom2DPoint(left_point);

    var coord_left_point_x1000 = illustration.fAddFunctionOfTwo1DPoints(left_point_coords.x, offset_left, SAM_FUNC_ADD, false);
    var coord_left_point_x = illustration.fAddFunctionOfTwo1DPoints(coord_left_point_x1000, one_thousandth, SAM_FUNC_MUL, false);
    var coord_left_point_y1000 = illustration.fAddFunctionOfTwo1DPoints(offset_height, left_point_coords.y, SAM_FUNC_SUB, false);
    var coord_left_point_y = illustration.fAddFunctionOfTwo1DPoints(coord_left_point_y1000, one_thousandth, SAM_FUNC_MUL, false);
    var left_actual = illustration.fAdd3DPoint(coord_left_point_x, coord_left_point_y);

    // a = (left_screen_x + offset_left) * (1/10000)

    // b = (right_screen_x + offset_right) * (1/1000)

    var offset_right = illustration.fAdd1DPoint(0.0, false);

    var right_point_coords = illustration.fGet1DIndicesFrom2DPoint(right_point);
    var coord_right_point_x1000 = illustration.fAddFunctionOfTwo1DPoints(right_point_coords.x, offset_right, SAM_FUNC_ADD, false);
    var coord_right_point_x = illustration.fAddFunctionOfTwo1DPoints(coord_right_point_x1000, one_thousandth, SAM_FUNC_MUL, false);
    var coord_right_point_y1000 = illustration.fAddFunctionOfTwo1DPoints(offset_height, right_point_coords.y, SAM_FUNC_SUB, false);
    var coord_right_point_y = illustration.fAddFunctionOfTwo1DPoints(coord_right_point_y1000, one_thousandth, SAM_FUNC_MUL, false);
    var right_actual = illustration.fAdd3DPoint(coord_right_point_x, coord_right_point_y);


    var one = illustration.fAdd1DPoint(1.0, false);

    var M_3x1_left = { m00: coord_left_point_x, 
                  m10: coord_left_point_y, 
                  m20: one};

    var pos3x3_x_left = illustration.fAdd1DPoint(-1936/1.5, false);
    var pos3x3_y = illustration.fAdd1DPoint(-1200.0, false);


    var u_left_array = illustration.fAdd3x1MatrixUpdatable(pos3x3_x_left, pos3x3_y, 2.5, 0, 1, M_3x1_left, BLACK_COLOR);

//    for(var q = 0; q<u_left_array.length; q++)
//       illustration.fSetVisibilityBooleans(u_left_array[q], [true, false]);

    var M_3x1_right = { m00: coord_right_point_x, 
                        m10: coord_right_point_y, 
                        m20: one};

//    var pos3x3_x_right = illustration.fAdd1DPoint(1936/1.5, false);
    var pos3x3_x_right = illustration.fAdd1DPoint(1936/1.2, false);

    illustration.fAdd3x1MatrixUpdatable(pos3x3_x_right, pos3x3_y, 2.5, 2, 3, M_3x1_right, BLACK_COLOR);

    // The fundamental matrix:

    f00 = illustration.fAdd1DPoint(1.055181917721, false);
    f10 = illustration.fAdd1DPoint(58.598646640191, false);
    f20 = illustration.fAdd1DPoint(-55.515826181426, false);
    f01 = illustration.fAdd1DPoint(58.101815380004, false);
    f11 = illustration.fAdd1DPoint(-0.043901607897, false);
    f21 = illustration.fAdd1DPoint(228.288799611412, false);
    f02 = illustration.fAdd1DPoint(-58.959671432265, false);
    f12 = illustration.fAdd1DPoint(-336.033919263930, false);
    f22 = illustration.fAdd1DPoint(110.511622263590, false);

    var F_3x3 = { m00: f00, m01: f01, m02: f02,  
                  m10: f10, m11: f11, m12: f12, 
                  m20: f20, m21: f21, m22: f22};



    var u1_point = illustration.fAdd3DPoint(coord_left_point_x, coord_left_point_y, one, false);
    var u2_point = illustration.fAdd3DPoint(coord_right_point_x, coord_right_point_y, one, false);


    var F_times_u2 = illustration.fMultiplyMatrixByVector3D(F_3x3, u2_point);

    var u1_times_F_times_u2 = illustration.fCreate3DDotProduct(u1_point, F_times_u2);

// If we want to write out the values of F,  use
//    var pos_result_x = illustration.fAdd1DPoint(700, false);
// Otherwise, use
    var pos_result_x = illustration.fAdd1DPoint(0, false);

    // render result of u1' * F * u2 
    var uFu_array = illustration.fAdd2DEquationPlusUpdatable(pos_result_x, pos3x3_y, 0.0, 4, u1_times_F_times_u2, 4);

    var uFu_val = illustration.fGet1DPointValue(u1_times_F_times_u2);

//    for(var q = 0; q<uFu_array.length; q++)
//       illustration.fSetVisibilityBooleans(uFu_array[q], [true, false]);


    // We have u1' * F * u2 = 0
    // Assume u2 is known u2 = (u2x , u2y, 1). We then have
    // 
    //                 [     ] [ u2x ] 
    // [ u1x u1y 1 ] * [  F  ] [ u2y ] = 0
    //                 [     ] [  1  ] 
    // 
    // Assume F * u2 = v2. We get
    //
    //                 [ v2x ] 
    // [ u1x u1y 1 ] * [ v2y ] = 0
    //                 [ v2z ] 
    //
    // or
    //
    // A * u1x + B * u1y + C = 0
    // 
    // with A = v2x, B = v2y, C = v2z
    //
    // Now if A is not equal to zero, use
    // 
    // u1x = (-B * u1y - C)/A
    //
    // Use for u1y = -4000 an 4000
    // 
    // If A = 0 use instead
    // 
    // u1y = (-A*u1x - C)/B  = (A*u1x + C)(-B)
    //
    // In the example we never get vertical lines and can use this formula.

    var ABC_coords = illustration.fGet1DIndicesFrom3DPoint(F_times_u2);

    // First I was thinking of letting the line go from x-coordinate
    // x=-4000 to x=+4000 but then I realized I have to clip per jpeg
    // image. But the variable names are still reflecting the 4000 idea.

    var minus_4000 = illustration.fAdd1DPoint(0.0, false);
    var plus_4000 = illustration.fAdd1DPoint(1.936, false);
    var minus_one = illustration.fAdd1DPoint(-1.0, false);

    var minuscoord_right_point_y = illustration.fAddFunctionOfTwo1DPoints(ABC_coords.x, minus_4000, SAM_FUNC_MUL, false);
    var that_plus_C = illustration.fAddFunctionOfTwo1DPoints(minuscoord_right_point_y, ABC_coords.z, SAM_FUNC_ADD, false);
    var minusB = illustration.fAddFunctionOfTwo1DPoints(ABC_coords.y, minus_one, SAM_FUNC_MUL, false);
    var u1y_minus4000 = illustration.fAddFunctionOfTwo1DPoints(that_plus_C, minusB, SAM_FUNC_DIV, false);

    var pluscoord_right_point_y = illustration.fAddFunctionOfTwo1DPoints(ABC_coords.x, plus_4000, SAM_FUNC_MUL, false);
    var that_plus_C2 = illustration.fAddFunctionOfTwo1DPoints(pluscoord_right_point_y, ABC_coords.z, SAM_FUNC_ADD, false);
    var u1y_plus4000 = illustration.fAddFunctionOfTwo1DPoints(that_plus_C2, minusB, SAM_FUNC_DIV, false);

    // Now we should convert to screen coordinates

    var minus_4 = illustration.fAddFunctionOfTwo1DPoints(minus_4000, one_thousandth, SAM_FUNC_DIV, false);
    var plus_4 = illustration.fAddFunctionOfTwo1DPoints(plus_4000, one_thousandth, SAM_FUNC_DIV, false);

    var minus_4_screen = illustration.fAddFunctionOfTwo1DPoints(minus_4, offset_left, SAM_FUNC_SUB, false);
    var plus_4_screen = illustration.fAddFunctionOfTwo1DPoints(plus_4, offset_left, SAM_FUNC_SUB, false);

    var u1y_minus_4 = illustration.fAddFunctionOfTwo1DPoints(u1y_minus4000, one_thousandth, SAM_FUNC_DIV, false);
    var u1y_plus_4 = illustration.fAddFunctionOfTwo1DPoints(u1y_plus4000, one_thousandth, SAM_FUNC_DIV, false);

    var u1y_minus_4_screen = illustration.fAddFunctionOfTwo1DPoints(offset_height, u1y_minus_4, SAM_FUNC_SUB, false);
    var u1y_plus_4_screen = illustration.fAddFunctionOfTwo1DPoints(offset_height, u1y_plus_4, SAM_FUNC_SUB, false);

     // a = (offset_height - left_point_y)*(1/1000)
     // a / (1/1000) = (offset_height - left_point_y)
     // left_point_y = offset_height - (a/ (1/1000))

    var first_point_L1 = illustration.fAdd2DPoint(minus_4_screen, u1y_minus_4_screen)
    var second_point_L1 = illustration.fAdd2DPoint(plus_4_screen, u1y_plus_4_screen)

    L1 = illustration.fAdd2DLine(first_point_L1, second_point_L1, RED_COLOR, 2, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(L1, [false, true, false]);


    /////////////////////////
    // Second epipolar line
    /////////////////////////

    var u1_times_F = illustration.fMultiplyVectorByMatrix3D(u1_point, F_3x3);
    var ABC_coords_2 = illustration.fGet1DIndicesFrom3DPoint(u1_times_F);

    var minus_4000_2 = illustration.fAdd1DPoint(0.0, false);
    var plus_4000_2 = illustration.fAdd1DPoint(1.936, false);

    var minuscoord_right_point_y_2 = illustration.fAddFunctionOfTwo1DPoints(ABC_coords_2.x, minus_4000_2, SAM_FUNC_MUL, false);
    var that_plus_C_2 = illustration.fAddFunctionOfTwo1DPoints(minuscoord_right_point_y_2, ABC_coords_2.z, SAM_FUNC_ADD, false);
    var minusB_2 = illustration.fAddFunctionOfTwo1DPoints(ABC_coords_2.y, minus_one, SAM_FUNC_MUL, false);
    var u1y_minus4000_2 = illustration.fAddFunctionOfTwo1DPoints(that_plus_C_2, minusB_2, SAM_FUNC_DIV, false);

    var pluscoord_right_point_y_2 = illustration.fAddFunctionOfTwo1DPoints(ABC_coords_2.x, plus_4000_2, SAM_FUNC_MUL, false);
    var that_plus_C2_2 = illustration.fAddFunctionOfTwo1DPoints(pluscoord_right_point_y_2, ABC_coords_2.z, SAM_FUNC_ADD, false);
    var u1y_plus4000_2 = illustration.fAddFunctionOfTwo1DPoints(that_plus_C2_2, minusB_2, SAM_FUNC_DIV, false);

    // Now we should convert to screen coordinates

    var minus_4_2 = illustration.fAddFunctionOfTwo1DPoints(minus_4000_2, one_thousandth, SAM_FUNC_DIV, false);
    var plus_4_2 = illustration.fAddFunctionOfTwo1DPoints(plus_4000_2, one_thousandth, SAM_FUNC_DIV, false);

    var minus_4_screen_2 = illustration.fAddFunctionOfTwo1DPoints(minus_4_2, offset_right, SAM_FUNC_SUB, false);
    var plus_4_screen_2 = illustration.fAddFunctionOfTwo1DPoints(plus_4_2, offset_right, SAM_FUNC_SUB, false);

    var u1y_minus_4_2 = illustration.fAddFunctionOfTwo1DPoints(u1y_minus4000_2, one_thousandth, SAM_FUNC_DIV, false);
    var u1y_plus_4_2 = illustration.fAddFunctionOfTwo1DPoints(u1y_plus4000_2, one_thousandth, SAM_FUNC_DIV, false);

    var u1y_minus_4_screen_2 = illustration.fAddFunctionOfTwo1DPoints(offset_height, u1y_minus_4_2, SAM_FUNC_SUB, false);
    var u1y_plus_4_screen_2 = illustration.fAddFunctionOfTwo1DPoints(offset_height, u1y_plus_4_2, SAM_FUNC_SUB, false);

     // a = (offset_height - left_point_y)*(1/1000)
     // a / (1/1000) = (offset_height - left_point_y)
     // left_point_y = offset_height - (a/ (1/1000))

    var first_point_L2 = illustration.fAdd2DPoint(minus_4_screen_2, u1y_minus_4_screen_2)
    var second_point_L2 = illustration.fAdd2DPoint(plus_4_screen_2, u1y_plus_4_screen_2)

    L2 = illustration.fAdd2DLine(first_point_L2, second_point_L2, RED_COLOR, 2, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(L2, [false, true, false]);



//var uFu_array = illustration.fAdd2DEquationPlusUpdatable(pos_result_x, pos3x3_y, 0.0, 4, ABC_coords.z, 4);

// (A, B, C) = (-20.28,  279.33,  204.70)

    var N = 416;
    Xcoords1 = [1348, 367, 407, 342, 941, 315, 1142, 1618, 1527, 1219, 1562, 1191, 1395, 729, 1492, 1422, 1746, 1342, 683, 1399, 1073, 723, 696, 356, 1355, 1044, 777, 876, 1406, 818, 1611, 1603, 1526, 1533, 1698, 1577, 1589, 1497, 899, 1555, 1628, 234, 1639, 763, 1586, 1225, 282, 1557, 1207, 1563, 895, 719, 420, 1258, 1677, 1070, 1235, 1035, 1516, 729, 1572, 1291, 1402, 1425, 321, 793, 1405, 1018, 938, 283, 1390, 1574, 1676, 580, 1801, 1511, 1566, 1226, 1553, 1698, 877, 1684, 808, 826, 698, 1131, 1300, 1091, 1207, 1230, 1490, 1322, 539, 1467, 1583, 1581, 1646, 1020, 523, 660, 1636, 1628, 282, 1684, 1261, 1568, 1638, 1057, 1073, 1458, 1212, 446, 1221, 1417, 1350, 328, 350, 1602, 517, 1453, 1544, 1048, 371, 354, 744, 1259, 1479, 883, 620, 1110, 1538, 1767, 1359, 1751, 381, 1469, 1268, 899, 1837, 791, 661, 922, 670, 994, 1853, 1535, 801, 1349, 1009, 854, 1239, 1234, 1284, 1313, 991, 1325, 1515, 827, 881, 1277, 866, 1058, 818, 1649, 1502, 1656, 816, 1602, 1425, 1531, 991, 1589, 1723, 1175, 1751, 980, 1211, 1575, 1685, 1437, 1058, 1636, 1603, 1553, 1620, 760, 1102, 1559, 1126, 1370, 1366, 1663, 1190, 1376, 1672, 1577, 1698, 408, 289, 1574, 1584, 1014, 1384, 870, 733, 336, 826, 891, 1260, 1355, 1477, 1027, 1551, 1761, 1553, 1567, 1669, 1406, 1349, 1278, 703, 669, 1087, 1535, 1573, 1206, 1024, 1669, 1132, 452, 863, 1479, 1656, 854, 967, 1723, 1540, 1552, 661, 1648, 1240, 782, 1757, 1202, 1711, 1442, 1240, 1644, 1533, 1124, 1593, 784, 782, 1017, 771, 891, 1862, 1584, 325, 780, 767, 764, 1786, 1309, 1163, 1351, 1406, 901, 1733, 1274, 1531, 1815, 1245, 1525, 663, 889, 1682, 1297, 364, 893, 959, 557, 1517, 1058, 366, 863, 955, 842, 1308, 785, 1235, 1636, 1230, 799, 1405, 1273, 246, 305, 1359, 1207, 1618, 907, 1219, 1210, 890, 761, 1576, 1615, 1382, 999, 1087, 1091, 1264, 1008, 1751, 1128, 1707, 252, 701, 1572, 1281, 405, 1127, 879, 1099, 669, 845, 677, 974, 1544, 1332, 1259, 1021, 688, 309, 1001, 856, 866, 1397, 354, 1304, 1539, 1269, 1574, 1303, 761, 1242, 1538, 1084, 837, 618, 1112, 1031, 833, 1215, 1139, 986, 1141, 882, 924, 775, 1196, 1183, 1222, 911, 344, 286, 1627, 1676, 377, 1340, 909, 1185, 1818, 1196, 1760, 1193, 1202, 1311, 1073, 1079, 1071, 398, 400, 992, 1765, 986, 1782, 992, 773, 975, 1093, 1114, 1025, 937, 769, 738, 1131, 949, 1208, 1003, 991, 706, 465, 934, 1772, 1032, 1755, 306, 390, 504, 448, 368, 318, 328, 1052];

    Ycoords1 = [377, 1001, 1036, 576, 864, 842, 762, 457, 303, 883, 1146, 349, 335, 875, 271, 165, 1048, 569, 676, 404, 687, 405, 925, 734, 653, 329, 893, 380, 761, 241, 778, 582, 559, 239, 937, 542, 981, 91, 662, 227, 787, 1132, 1059, 921, 668, 856, 925, 812, 484, 548, 610, 1091, 1049, 698, 812, 845, 842, 643, 1198, 918, 665, 307, 166, 410, 1140, 934, 552, 1096, 784, 698, 460, 136, 693, 426, 301, 169, 697, 712, 513, 763, 890, 283, 869, 1117, 912, 346, 556, 335, 334, 674, 215, 365, 1089, 321, 477, 1129, 930, 662, 1089, 1143, 689, 787, 925, 735, 493, 272, 291, 718, 609, 232, 904, 945, 696, 384, 397, 833, 991, 522, 1093, 368, 118, 832, 750, 640, 398, 937, 182, 835, 419, 703, 1123, 1162, 801, 773, 995, 305, 850, 662, 791, 873, 710, 664, 668, 439, 1149, 168, 1093, 424, 630, 603, 748, 573, 720, 725, 257, 768, 299, 403, 407, 689, 935, 803, 690, 766, 206, 1057, 556, 1133, 463, 566, 1095, 139, 520, 714, 1133, 945, 346, 193, 1140, 150, 660, 484, 845, 626, 1026, 900, 871, 660, 332, 421, 948, 579, 922, 1126, 1037, 1083, 320, 600, 617, 773, 596, 576, 503, 926, 958, 1135, 888, 667, 414, 273, 205, 562, 100, 460, 513, 782, 1129, 232, 825, 1194, 927, 893, 769, 168, 547, 752, 350, 1129, 527, 451, 656, 249, 454, 603, 264, 1090, 103, 554, 702, 1097, 563, 825, 1116, 917, 518, 139, 1154, 570, 104, 703, 417, 683, 736, 642, 1108, 667, 801, 422, 998, 879, 960, 1092, 945, 1151, 209, 559, 262, 375, 1138, 509, 1122, 1163, 785, 617, 358, 437, 1060, 603, 609, 1122, 1104, 1088, 69, 660, 620, 404, 950, 908, 811, 851, 1134, 795, 811, 1132, 222, 1115, 1151, 1145, 311, 619, 457, 881, 640, 371, 1094, 877, 1090, 574, 331, 355, 707, 359, 608, 720, 1092, 353, 761, 1126, 826, 108, 554, 1025, 719, 375, 704, 1143, 432, 709, 239, 200, 548, 937, 1103, 360, 673, 675, 379, 562, 421, 640, 850, 313, 835, 136, 637, 739, 631, 283, 878, 931, 1146, 569, 727, 383, 696, 857, 626, 636, 815, 747, 934, 678, 652, 839, 1094, 1141, 977, 420, 795, 622, 242, 941, 337, 1053, 722, 786, 593, 1121, 322, 819, 600, 805, 998, 688, 910, 773, 685, 603, 846, 783, 674, 574, 828, 801, 650, 951, 943, 863, 836, 628, 903, 830, 801, 939, 637, 1074, 319, 793, 617, 723, 618, 834, 928, 833, 707, 366];

    for(var q = 0; q<N; q++)
    {
       var a_point  = illustration.fLazyAdd2DPoint(Xcoords1[q]-1936.0, half_height-Ycoords1[q], 0, true);
       var circ = illustration.fAdd2DCirclePixelRadius(a_point, 5, 2, BLACK_COLOR, LIGHT_YELLOW_COLOR, true);
       illustration.fSetVisibilityBooleans(circ, [false, false, true]);

    }

    Xcoords2 = [1080, 117, 159, 106, 651, 62, 880, 1559, 1224, 955, 1488, 940, 1120, 365, 1197, 1146, 1649, 1075, 302, 1122, 808, 382, 313, 108, 1088, 777, 436, 594, 1125, 396, 1534, 1529, 1439, 1229, 1612, 1511, 1510, 1206, 603, 1245, 1552, 16, 1563, 412, 1505, 964, 16, 1465, 949, 1494, 595, 675, 170, 998, 1595, 800, 971, 767, 1539, 362, 1489, 1039, 1130, 1144, 131, 452, 1133, 1030, 650, 16, 1114, 1261, 1592, 154, 1627, 1215, 1479, 965, 1481, 1610, 566, 1555, 478, 816, 319, 886, 1038, 824, 961, 970, 1197, 1060, 408, 1178, 1522, 1501, 1568, 750, 383, 596, 1558, 1552, 16, 1599, 1000, 1254, 1512, 785, 808, 1173, 948, 186, 960, 1136, 1082, 76, 98, 1539, 373, 1165, 1239, 777, 119, 109, 412, 991, 1190, 578, 221, 848, 1477, 1669, 1094, 1648, 135, 1180, 1003, 603, 1697, 455, 266, 633, 284, 722, 1710, 1232, 782, 1081, 738, 541, 977, 970, 1038, 1047, 655, 1056, 1216, 524, 587, 1013, 554, 789, 496, 1570, 1206, 1579, 491, 1525, 1145, 1444, 1000, 1272, 1640, 915, 1652, 695, 960, 1261, 1605, 1158, 793, 1574, 1526, 1460, 1523, 412, 835, 1469, 880, 1096, 1100, 1585, 924, 1352, 1592, 1493, 1566, 161, 28, 1488, 1505, 744, 1109, 558, 369, 146, 502, 594, 997, 1089, 1188, 756, 1244, 1663, 1481, 1479, 1589, 1129, 1080, 1388, 326, 272, 822, 1232, 1506, 944, 769, 1589, 874, 116, 557, 1189, 1591, 541, 625, 1632, 1237, 1478, 266, 1566, 981, 444, 1656, 937, 1631, 1160, 1242, 1569, 1233, 863, 1535, 451, 446, 747, 744, 594, 1709, 1526, 23, 438, 420, 735, 1673, 1298, 834, 1083, 1130, 625, 1637, 1012, 1466, 1697, 982, 1408, 273, 596, 1600, 1033, 120, 893, 967, 438, 1221, 793, 122, 570, 664, 522, 1039, 447, 1236, 1556, 967, 784, 1130, 1269, 31, 113, 1092, 948, 1559, 605, 960, 956, 889, 409, 1494, 1541, 1109, 741, 823, 840, 1003, 735, 1651, 879, 1617, 42, 324, 1257, 1020, 157, 865, 596, 836, 609, 542, 292, 618, 1238, 1066, 991, 1031, 310, 53, 728, 566, 563, 1122, 109, 1037, 1232, 1003, 1261, 1038, 417, 982, 1234, 815, 516, 531, 847, 756, 535, 956, 876, 711, 882, 575, 632, 431, 937, 924, 957, 912, 154, 22, 1565, 1593, 132, 1076, 606, 941, 1691, 936, 1654, 934, 1207, 1057, 804, 816, 803, 151, 150, 710, 1657, 710, 1665, 712, 433, 698, 830, 849, 752, 651, 423, 381, 866, 662, 949, 723, 710, 333, 198, 647, 1665, 763, 1651, 51, 136, 219, 185, 119, 64, 76, 798];

    Ycoords2 = [424, 989, 1034, 426, 840, 774, 752, 563, 395, 872, 1088, 366, 397, 841, 362, 255, 1007, 594, 602, 458, 672, 298, 898, 636, 669, 309, 865, 315, 771, 130, 802, 653, 623, 344, 925, 619, 958, 211, 622, 338, 812, 1170, 1017, 897, 718, 847, 885, 826, 495, 621, 558, 1081, 1050, 702, 832, 828, 834, 622, 1128, 892, 714, 351, 249, 467, 1172, 911, 585, 1070, 756, 577, 505, 268, 744, 275, 462, 280, 736, 711, 592, 798, 866, 434, 839, 1103, 883, 349, 577, 328, 355, 676, 315, 409, 1090, 399, 569, 1073, 921, 640, 1091, 1144, 738, 812, 885, 776, 514, 377, 431, 708, 594, 321, 890, 917, 696, 444, 442, 765, 976, 606, 1098, 436, 245, 813, 660, 512, 296, 922, 282, 806, 281, 692, 1072, 1088, 802, 807, 980, 386, 842, 622, 823, 842, 640, 628, 592, 407, 1078, 286, 1078, 466, 605, 551, 746, 579, 722, 732, 211, 771, 391, 326, 345, 695, 914, 785, 641, 797, 310, 1015, 493, 1077, 515, 632, 1071, 273, 621, 708, 1069, 926, 368, 314, 1076, 246, 642, 583, 856, 680, 994, 871, 855, 707, 335, 466, 932, 657, 908, 1081, 1001, 1039, 465, 472, 468, 798, 660, 551, 542, 903, 937, 1164, 862, 626, 440, 333, 302, 539, 233, 582, 592, 802, 1069, 308, 820, 1138, 900, 858, 753, 286, 623, 747, 326, 1069, 527, 281, 610, 340, 564, 551, 212, 1039, 232, 624, 630, 1044, 575, 788, 1056, 903, 619, 238, 1111, 649, 233, 693, 526, 628, 687, 621, 1097, 626, 831, 527, 985, 848, 940, 1080, 928, 1106, 214, 587, 335, 317, 1071, 531, 1071, 1086, 781, 666, 224, 380, 1017, 619, 474, 1103, 1081, 1089, 198, 642, 489, 339, 931, 883, 809, 816, 1094, 818, 804, 1120, 301, 1075, 1196, 1180, 369, 623, 563, 857, 643, 392, 1075, 845, 1044, 649, 391, 324, 692, 351, 620, 697, 1039, 354, 796, 1161, 782, 243, 572, 1018, 709, 311, 691, 1143, 366, 641, 184, 314, 575, 922, 1077, 232, 548, 651, 309, 508, 473, 512, 843, 406, 828, 268, 651, 688, 638, 381, 861, 909, 1152, 558, 709, 307, 696, 843, 598, 630, 784, 716, 911, 677, 651, 830, 1074, 1171, 957, 536, 819, 493, 302, 921, 353, 1009, 718, 817, 595, 1086, 368, 802, 582, 788, 984, 583, 891, 808, 658, 686, 824, 739, 646, 562, 814, 780, 615, 930, 921, 849, 812, 631, 884, 808, 753, 913, 601, 1025, 294, 822, 471, 627, 511, 776, 894, 763, 596, 348];

    for(var q = 0; q<N; q++)
    {
       var a_point  = illustration.fLazyAdd2DPoint(Xcoords2[q], half_height-Ycoords2[q], 0, true);
       var circ = illustration.fAdd2DCirclePixelRadius(a_point, 5, 2, BLACK_COLOR, LIGHT_YELLOW_COLOR, true);
       illustration.fSetVisibilityBooleans(circ, [false, false, true]);
    }
 
}

function fCH7_InitDeterminant2DVisualization(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("determinant2d_visualization_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.5, -2.0, +2.5, +2.0, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var height = illustration.fCreateFontHeight1DIdx();
    var height2= illustration.fAddFunctionOfTwo1DPoints(height, CONST_TWO, SAM_FUNC_MUL, false);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd2DPoint(0,0, false);
    var minusX = illustration.fLazyAdd2DPoint(-2,0, false);
    var plusX  = illustration.fLazyAdd2DPoint(+2,0, false);
    var minusY = illustration.fLazyAdd2DPoint(0, -1.75, false);
    var plusY  = illustration.fLazyAdd2DPoint(0, +1.75, false);

    var a1  = illustration.fLazyAdd2DPoint(1.0, 0.5, true);
    var a1_coords = illustration.fGet1DIndicesFrom2DPoint(a1);
    var a2  = illustration.fLazyAdd2DPoint(-0.5, 1.0, true);
    var a2_coords = illustration.fGet1DIndicesFrom2DPoint(a2);
    var a1a2 = illustration.fAdd2DVectors(a1,a2, false);
    var M = { m00: a1_coords.x, m01: a2_coords.x,
              m10: a1_coords.y, m11: a2_coords.y};
    var det = illustration.fCreate2DDeterminant(M);

    // make trick so that the determinant poly can have different colors depending on sign of det
    var bool_det1 = illustration.fAddFunctionOfTwo1DPoints(det, det, SAM_FUNC_BOOLEAN_IS_POSITIVE, false);
    var bool_det2 = illustration.fAddFunctionOfTwo1DPoints(CONST_ONE, bool_det1, SAM_FUNC_SUB, false);
    var offset  = illustration.fAdd1DPoint(100,false);
    var delta1    = illustration.fAddFunctionOfTwo1DPoints(offset, bool_det1, SAM_FUNC_MUL, false);
    var delta2    = illustration.fAddFunctionOfTwo1DPoints(offset, bool_det2, SAM_FUNC_MUL, false);
    var moveaway1 = illustration.fAdd2DPoint(delta1, delta1);
    var moveaway2 = illustration.fAdd2DPoint(delta2, delta2);
    var o_1       = illustration.fAdd2DVectors(origin, moveaway1, false);
    var a1_1      = illustration.fAdd2DVectors(a1, moveaway1, false);
    var a2_1      = illustration.fAdd2DVectors(a2, moveaway1, false);
    var a1a2_1    = illustration.fAdd2DVectors(a1a2, moveaway1, false);
    var o_2       = illustration.fAdd2DVectors(origin, moveaway2, false);
    var a1_2      = illustration.fAdd2DVectors(a1, moveaway2, false);
    var a2_2      = illustration.fAdd2DVectors(a2, moveaway2, false);
    var a1a2_2    = illustration.fAdd2DVectors(a1a2, moveaway2, false);
    // draw determinant poly
    illustration.fAdd2DPolygon([o_1, a1_1, a1a2_1, a2_1], 1.0, LIGHT_GRAY_COLOR, "rgba(255,120,120,0.5)", true);
    illustration.fAdd2DPolygon([o_2, a1_2, a1a2_2, a2_2], 1.0, LIGHT_GRAY_COLOR, "rgba(120,255,120,0.5)", true);

    // draw coord system and lines, and equations at the end of the lines
    illustration.fAdd2DLine(minusX, plusX, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(minusY, plusY, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(origin, a1, RED_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(origin, a2, GREEN_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, origin, a1, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, origin, a2, 1.0);

    const c_mtx_y_middle = -1.4;
    const c_mtx_x = -1.5;
    var y_middle = illustration.fAdd1DPoint(c_mtx_y_middle, false);
    var x = illustration.fAdd1DPoint(c_mtx_x, false);

    illustration.fAdd2x2MatrixUpdatable(x, y_middle, 2.5, 0, 1, M, RED_COLOR, GREEN_COLOR);    // this is for the matrix...

    // render determinant to the left
    var det_y  = illustration.fAddFunctionOfTwo1DPoints(y_middle, height2, SAM_FUNC_SUB, false);
    illustration.fAdd2DEquationPlusUpdatable(x, det_y, 0.0, 4, det, 2);
}

function fCH7_InitDeterminant3DVisualization(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("determinant3d_visualization_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.45, -0.3, +0.45, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    var camera2 = new SamCameraObj(canvas,new Vec3(2.5, 2.0, 6.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([
        camera2
    ]);
    camera2.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);
    illustration.fActivateDepth3DSorting(true);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd3DPoint(0,0,0, false);

    var axis_x = illustration.fLazyAdd3DPoint(1,0,0,false);
    var axis_y = illustration.fLazyAdd3DPoint(0,1,0,false);
    var axis_z = illustration.fLazyAdd3DPoint(0,0,1,false);

    var a1  = illustration.fLazyAdd3DPoint(1.0, 0.5,0, true);
    var a1_coords = illustration.fGet1DIndicesFrom3DPoint(a1);
    var a2  = illustration.fLazyAdd3DPoint(-0.5, 1.0,0, true);
    var a2_coords = illustration.fGet1DIndicesFrom3DPoint(a2);
    var a3  = illustration.fLazyAdd3DPoint(-0.2, 0.2, 0.8, true);
    var a3_coords = illustration.fGet1DIndicesFrom3DPoint(a3);

    var a1a2   = illustration.fAdd3DVectors(a1,a2, false);
    var a1a3   = illustration.fAdd3DVectors(a1,a3, false);
    var a2a3   = illustration.fAdd3DVectors(a2,a3, false);
    var a1a2a3 = illustration.fAdd3DVectors(a1a2,a3, false);

    var zero = illustration.fAdd1DPoint(0.0, false);
    var a1_proj = illustration.fAdd3DPoint(a1_coords.x, zero, a1_coords.z);
    var a2_proj = illustration.fAdd3DPoint(a2_coords.x, zero, a2_coords.z);
    var a3_proj = illustration.fAdd3DPoint(a3_coords.x, zero, a3_coords.z);

    var p1_idx  = illustration.fLazyAdd3DPoint(-2.0, 0.0, -2.0, false);
    var p2_idx  = illustration.fLazyAdd3DPoint(+2.0, 0.0, -2.0, false);
    var p3_idx  = illustration.fLazyAdd3DPoint(+2.0, 0.0, +2.0, false);
    var p4_idx  = illustration.fLazyAdd3DPoint(-2.0, 0.0, +2.0, false);
    //var p12_idx = illustration.fLazyAdd3DPoint( 0.0, 0.0, -2.0, false);
    //var p23_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0,  0.0, false);
    //var p34_idx = illustration.fLazyAdd3DPoint( 0.0, 0.0, +2.0, false);
    //var p14_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0,  0.0, false);


    // draw ground plane
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true); // just lines
    // I'v split the ground plane into four quadrants to make sorting in depth better, though it did not work with the lines for sorting.
//    illustration.fAdd3DPolygon([p1_idx,p12_idx,origin,p14_idx], 0.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
//    illustration.fAdd3DPolygon([p2_idx,p23_idx,origin,p12_idx], 0.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
//    illustration.fAdd3DPolygon([p3_idx,p34_idx,origin,p23_idx], 0.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
//    illustration.fAdd3DPolygon([p4_idx,p14_idx,origin,p34_idx], 0.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    // add polys for determinant volume
    illustration.fAdd3DPolygonDepthCueLines([origin, a1, a1a2, a2], 0.5, 2.5, GRAY_COLOR, "rgba(255,100,100,0.5)", true);
    illustration.fAdd3DPolygonDepthCueLines([origin, a2, a2a3, a3], 0.5, 2.5, GRAY_COLOR, "rgba(100,255,100,0.5)", true);
    illustration.fAdd3DPolygonDepthCueLines([origin, a1, a1a3, a3], 0.5, 2.5, GRAY_COLOR, "rgba(100,100,255,0.5)", true);
    illustration.fAdd3DPolygonDepthCueLines([a1, a1a2, a1a2a3, a1a3], 0.5, 2.5, GRAY_COLOR, "rgba(255,255,100,0.5)", true);
    illustration.fAdd3DPolygonDepthCueLines([a2, a1a2, a1a2a3, a2a3], 0.5, 2.5, GRAY_COLOR, "rgba(255,100,255,0.5)", true);
    illustration.fAdd3DPolygonDepthCueLines([a3, a1a3, a1a2a3, a2a3], 0.5, 2.5, GRAY_COLOR, "rgba(100,255,255,0.5)", true);

    // draw axes
    illustration.fAdd3DLine(origin, axis_x, BLACK_COLOR, 1, true, false, 0.0, 0.0);
    illustration.fAdd3DLine(origin, axis_y, BLACK_COLOR, 1, true, false, 0.0, 0.0);
    illustration.fAdd3DLine(origin, axis_z, BLACK_COLOR, 1, true, false, 0.0, 0.0);

    illustration.fAdd3DLine(origin, a1, RED_COLOR, 4, true, false, 0.0, 0.0);
    illustration.fAdd3DLine(origin, a2, GREEN_COLOR, 4, true, false, 0.0, 0.0);
    illustration.fAdd3DLine(origin, a3, BLUE_COLOR, 4, true, false, 0.0, 0.0);

    // draw some lines and circles to better reveal the spatial relationships of the 3D vectors...
    illustration.fAdd3DLine(a1_proj, a1, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(a2_proj, a2, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(a3_proj, a3, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);

    illustration.fAdd3DLine(a1_proj, origin, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(a2_proj, origin, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(a3_proj, origin, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DCirclePixelRadius(a1_proj, 3, 0, BLACK_COLOR, LIGHT_GRAY_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(a2_proj, 3, 0, BLACK_COLOR, LIGHT_GRAY_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(a3_proj, 3, 0, BLACK_COLOR, LIGHT_GRAY_COLOR, true);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, origin, a1, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(3, origin, a2, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(4, origin, a3, 1.0);

    var M = { m00: a1_coords.x, m01: a2_coords.x, m02: a3_coords.x,
              m10: a1_coords.y, m11: a2_coords.y, m12: a3_coords.y,
              m20: a1_coords.z, m21: a2_coords.z, m22: a3_coords.z};
    var det = illustration.fCreate3DDeterminant(M);

    // render determinant to the bottom left
    var det_x = illustration.fAdd1DPoint(-0.30, false);
    var det_y = illustration.fAdd1DPoint(-0.25, false);
    illustration.fAdd2DEquationPlusUpdatable(det_x, det_y, 0.0, 5, det, 2);

    var height_1D_idx = illustration.fCreateFontHeight1DIdx();
    var factorh       = illustration.fAdd1DPoint(3.0, false);
    var height_X_f    = illustration.fAddFunctionOfTwo1DPoints(height_1D_idx, factorh, SAM_FUNC_MUL, false);
    var mtx_y         = illustration.fAddFunctionOfTwo1DPoints(height_X_f, det_y, SAM_FUNC_ADD, false);

    illustration.fAdd3x3MatrixUpdatable(det_x, mtx_y, 2.5, 0, 1, M, RED_COLOR, GREEN_COLOR, BLUE_COLOR);
}

function fCH7_InitAddingRowDoesntChangeArea(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("adding_row_doesnt_change_area_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.5, -2.0, +2.5, +2.0, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    // slider variable
    var lambda = illustration.fAdd1DPoint(0.6, false);
    // connect slider
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0] = lambda; 

    var height = illustration.fCreateFontHeight1DIdx();
    var height2= illustration.fAddFunctionOfTwo1DPoints(height, CONST_TWO, SAM_FUNC_MUL, false);
    var my_three = illustration.fAdd1DPoint(3.0, false);
    var height3= illustration.fAddFunctionOfTwo1DPoints(height, my_three, SAM_FUNC_MUL, false);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd2DPoint(0,0, false);
    var minusX = illustration.fLazyAdd2DPoint(-2,0, false);
    var plusX  = illustration.fLazyAdd2DPoint(+2,0, false);
    var minusY = illustration.fLazyAdd2DPoint(0, -1.75, false);
    var plusY  = illustration.fLazyAdd2DPoint(0, +1.75, false);

    var a1  = illustration.fLazyAdd2DPoint(1.1, 0.2, true);
    var a1_coords = illustration.fGet1DIndicesFrom2DPoint(a1);
    var a2  = illustration.fLazyAdd2DPoint(0.1, 0.7, true);
    var a2_coords = illustration.fGet1DIndicesFrom2DPoint(a2);
    var a1a2 = illustration.fAdd2DVectors(a1,a2, false);
    var M = { m00: a1_coords.x, m01: a2_coords.x,
              m10: a1_coords.y, m11: a2_coords.y};
    var det = illustration.fCreate2DDeterminant(M);


    // create vector that is a1 + \lambda a2
    var lambda_times_a2_x = illustration.fAddFunctionOfTwo1DPoints(lambda, a2_coords.x, SAM_FUNC_MUL, false);
    var lambda_times_a2_y = illustration.fAddFunctionOfTwo1DPoints(lambda, a2_coords.y, SAM_FUNC_MUL, false);
    var lambda_times_a2 = illustration.fAdd2DPoint(lambda_times_a2_x, lambda_times_a2_y);
    var a1_plus_lambda_times_a2 = illustration.fAdd2DVectors(a1, lambda_times_a2, false);

    var a1_plus_lambda_times_a2_a2 = illustration.fAdd2DVectors(a1_plus_lambda_times_a2, a2);


    var a1_plus_etc_coords = illustration.fGet1DIndicesFrom2DPoint(a1_plus_lambda_times_a2);

    var altM = { m00: a1_plus_etc_coords.x, m01: a2_coords.x,
                 m10: a1_plus_etc_coords.y, m11: a2_coords.y};

    var altDet = illustration.fCreate2DDeterminant(altM);


    // create vector for text placement that is a1 + 0.5\lambda a2
    var half = illustration.fAdd1DPoint(0.5,false);
    var half_lambda = illustration.fAddFunctionOfTwo1DPoints(half, lambda, SAM_FUNC_MUL, false);
    var half_lambda_times_a2_x = illustration.fAddFunctionOfTwo1DPoints(half_lambda, a2_coords.x, SAM_FUNC_MUL, false);
    var half_lambda_times_a2_y = illustration.fAddFunctionOfTwo1DPoints(half_lambda, a2_coords.y, SAM_FUNC_MUL, false);
    var half_lambda_times_a2 = illustration.fAdd2DPoint(half_lambda_times_a2_x, half_lambda_times_a2_y);
    var a1_plus_half_lambda_times_a2 = illustration.fAdd2DVectors(a1, half_lambda_times_a2, false);


    // draw determinant poly 
    illustration.fAdd2DPolygon([origin, a1, a1a2, a2], 1.0, LIGHT_GRAY_COLOR, "rgba(120,120,255,0.5)", true);
    var red_area = illustration.fAdd2DPolygon([origin, a1_plus_lambda_times_a2, a1_plus_lambda_times_a2_a2, a2], 1.0, LIGHT_GRAY_COLOR, "rgba(255,120,255,0.5)", true);
    illustration.fSetVisibilityBooleans(red_area, [false, true]);


    // draw coord system and lines, and equations at the end of the lines
    illustration.fAdd2DLine(minusX, plusX, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(minusY, plusY, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(origin, a1, BLUE_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(origin, a2, GREEN_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, origin, a1, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, origin, a2, 1.0);

    var black_arrow = illustration.fAdd2DLine(a1, a1_plus_lambda_times_a2, BLACK_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(black_arrow, [false, true]);

    var black_arrow_text = illustration.fAdd2DPixelEquationAtVectorEndPoint(6, origin, a1_plus_half_lambda_times_a2, 1.0);
    illustration.fSetVisibilityBooleans(black_arrow_text, [false, true]);

    var red_arrow = illustration.fAdd2DLine(origin, a1_plus_lambda_times_a2, RED_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(red_arrow, [false, true]);

    var red_arrow_text = illustration.fAdd2DPixelEquationAtVectorEndPoint(7, origin, a1_plus_lambda_times_a2, 1.0);
    illustration.fSetVisibilityBooleans(red_arrow_text, [false, true]);

    const c_mtx_y_middle = -1.4;
    const c_mtx_x = -1.5;
    var y_middle = illustration.fAdd1DPoint(c_mtx_y_middle, false);
    var x = illustration.fAdd1DPoint(c_mtx_x, false);
    var zx = illustration.fAdd1DPoint(0.0, false);
    var mx = illustration.fAdd1DPoint(-c_mtx_x, false);

    illustration.fAdd2x2MatrixUpdatable(x, y_middle, 2.5, 0, 1, M, BLUE_COLOR, GREEN_COLOR);    // this is for the matrix...

    // render determinant to the left
    var det_y  = illustration.fAddFunctionOfTwo1DPoints(y_middle, height2, SAM_FUNC_SUB, false);
    var lambda_y_pos  = illustration.fAddFunctionOfTwo1DPoints(y_middle, height3, SAM_FUNC_SUB, false);
    illustration.fAdd2DEquationPlusUpdatable(x, det_y, 0.0, 4, det, 2);

    // render lambda in the middle
    var lambda_print = illustration.fAdd2DEquationPlusUpdatable(zx, lambda_y_pos, 0.0, 5, lambda, 2);
    for(var q = 0; q<lambda_print.length; q++)
       illustration.fSetVisibilityBooleans(lambda_print[q], [false, true]);

    // render determinant to the right
    var right_det = illustration.fAdd2DEquationPlusUpdatable(mx, det_y, 0.0, 8, altDet, 2);
    for(var q = 0; q<right_det.length; q++)
       illustration.fSetVisibilityBooleans(right_det[q], [false, true]);

    var right_mtx = illustration.fAdd2x2MatrixUpdatable(mx, y_middle, 2.5, 9, 10, altM, RED_COLOR, GREEN_COLOR);    // this is for the matrix...
    for(var q = 0; q<right_mtx.length; q++)
       illustration.fSetVisibilityBooleans(right_mtx[q], [false, true]);
}


function fCH7_InitDeterminant2DSolving(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("determinant2d_solving_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -3.0, -2.5, +3.0, +2.0, false, -1.75, -1.40, 1.75, 1.5, 1.2);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd2DPoint(0,0, false);
    var minusX = illustration.fLazyAdd2DPoint(-2.75,0, false);
    var plusX  = illustration.fLazyAdd2DPoint(+2.75,0, false);
    var minusY = illustration.fLazyAdd2DPoint(0, -2.25, false);
    var plusY  = illustration.fLazyAdd2DPoint(0, +1.75, false);
    var height = illustration.fCreateFontHeight1DIdx();
    var height2= illustration.fAddFunctionOfTwo1DPoints(height, CONST_TWO, SAM_FUNC_MUL, false);

    var a1  = illustration.fLazyAdd2DPoint(1.0, 0.5, true);
    var a1_coords = illustration.fGet1DIndicesFrom2DPoint(a1);
    var a2  = illustration.fLazyAdd2DPoint(-0.5, 1.0, true);
    var a2_coords = illustration.fGet1DIndicesFrom2DPoint(a2);
    var a1a2 = illustration.fAdd2DVectors(a1,a2, false);

    // render matrix to the left
    const c_left_mtx_y_middle = -1.4;
    const c_left_mtx_x = -1.5;
    var y_middle = illustration.fAdd1DPoint(c_left_mtx_y_middle, false);
    var left_x= illustration.fAdd1DPoint(c_left_mtx_x, false);
    var M = { m00: a1_coords.x, m01: a2_coords.x,
              m10: a1_coords.y, m11: a2_coords.y};
    illustration.fAdd2x2MatrixUpdatable(left_x, y_middle, 2.5, 0, 1, M, RED_COLOR, GREEN_COLOR);    // this is for the matrix...

    // render determinant to the left
    var det_y  = illustration.fAddFunctionOfTwo1DPoints(y_middle, height2, SAM_FUNC_SUB, false);
    var det = illustration.fCreate2DDeterminant(M);
    // make trick so that the determinant poly can have different colors depending on sign of det
    var bool_det1 = illustration.fAddFunctionOfTwo1DPoints(det, det, SAM_FUNC_BOOLEAN_IS_POSITIVE, false);
    var bool_det2 = illustration.fAddFunctionOfTwo1DPoints(CONST_ONE, bool_det1, SAM_FUNC_SUB, false);
    var offset  = illustration.fAdd1DPoint(100,false);
    var delta1    = illustration.fAddFunctionOfTwo1DPoints(offset, bool_det1, SAM_FUNC_MUL, false);
    var delta2    = illustration.fAddFunctionOfTwo1DPoints(offset, bool_det2, SAM_FUNC_MUL, false);
    var moveaway1 = illustration.fAdd2DPoint(delta1, delta1);
    var moveaway2 = illustration.fAdd2DPoint(delta2, delta2);
    var o_1       = illustration.fAdd2DVectors(origin, moveaway1, false);
    var a1_1      = illustration.fAdd2DVectors(a1, moveaway1, false);
    var a2_1      = illustration.fAdd2DVectors(a2, moveaway1, false);
    var a1a2_1    = illustration.fAdd2DVectors(a1a2, moveaway1, false);
    var o_2       = illustration.fAdd2DVectors(origin, moveaway2, false);
    var a1_2      = illustration.fAdd2DVectors(a1, moveaway2, false);
    var a2_2      = illustration.fAdd2DVectors(a2, moveaway2, false);
    var a1a2_2    = illustration.fAdd2DVectors(a1a2, moveaway2, false);
    // draw determinant poly
    illustration.fAdd2DPolygon([o_1, a1_1, a1a2_1, a2_1], 1.0, LIGHT_GRAY_COLOR, "rgba(255,120,120,0.5)", true);
    illustration.fAdd2DPolygon([o_2, a1_2, a1a2_2, a2_2], 1.0, LIGHT_GRAY_COLOR, "rgba(120,255,120,0.5)", true);

    // draw coord system and lines, and equations at the end of the lines
    illustration.fAdd2DLine(minusX, plusX, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(minusY, plusY, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(origin, a1, RED_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(origin, a2, GREEN_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, origin, a1, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, origin, a2, 1.0);

    illustration.fAdd2DEquationPlusUpdatable(left_x, det_y, 0.0, 4, det, 2);
    illustration.fRound1DPoint(det, 2);     // make determinant at most two decimals

    // create a vector for the righthand side of the equation, i.e., the b in Ax=b
    var vec_x = illustration.fAdd1DPoint(1.0, true);
    var vec_y = illustration.fAdd1DPoint(-0.5, true);
    var vec   = illustration.fAdd2DPoint(vec_x, vec_y);
    illustration.fAdd2DLine(origin, vec, BLACK_COLOR, 2, true, false, 0.0, 0.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(10, origin, vec, 1.0);

    // render systems of equation to the right, where the matrix comes from the vectors in the canvas
    // the vector to the right comes from the sliders, and we want to solve for v_x,v_y, i.e., M*(v_x,v_y) = (slider_x,slider_y)
    const c_right_mtx_x = +0.5;
    var right_x= illustration.fAdd1DPoint(c_right_mtx_x, false);

    illustration.fAdd2x2MatrixVecEqVecUpdatable(right_x, y_middle, 2.5,  5, M, 6, vec_x, vec_y, 7, GREEN_COLOR, RED_COLOR, 8.0, 9.5);


    // time to compute the solution, using Cramer's rule
    var M0 = { m00: vec_x, m01: a2_coords.x,
               m10: vec_y, m11: a2_coords.y };
    var M1 = { m00: a1_coords.x, m01: vec_x,
               m10: a1_coords.y, m11: vec_y} ;
    var det0 = illustration.fCreate2DDeterminant(M0);
    var det1 = illustration.fCreate2DDeterminant(M1);
    // the solution is then: (det0/det, det1/det), if det != 0
    var x_solution = illustration.fAddFunctionOfTwo1DPoints(det0, det, SAM_FUNC_DIV, false);
    var y_solution = illustration.fAddFunctionOfTwo1DPoints(det1, det, SAM_FUNC_DIV, false);

    var solution_x_pos = illustration.fAdd1DPoint(0.7, false);
    var y2  = illustration.fAddFunctionOfTwo1DPoints(det_y, height, SAM_FUNC_SUB, false);
    illustration.fAdd2DEquationPlusUpdatable(solution_x_pos, det_y, 0.0, 8, x_solution, 2);
    illustration.fAdd2DEquationPlusUpdatable(solution_x_pos, y2, 0.0, 9, y_solution, 2);
}


function fCH7_InitDetInverse2DVisualization(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("det_inverse_2d_visualization_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -3.0, -2.0, +3.0, +3.0, true, -2.75, -1.75, 2.75, 2.75, 1.2);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.5;

    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd2DPoint(0,0, false);

    const angle = Math.PI*0.5;
    // notice that the first column of the four coords below is a rotation matrix
    // second column is a shearing matrix
    var a1x = illustration.fAdd1DPoint(+Math.cos(angle), true);
    var a1y = illustration.fAdd1DPoint(+Math.sin(angle), true);
    var a2x = illustration.fAdd1DPoint(-Math.sin(angle), true);
    var a2y = illustration.fAdd1DPoint(+Math.cos(angle), true);

    var a1  = illustration.fAdd2DPoint(a1x, a1y);
    var a2  = illustration.fAdd2DPoint(a2x, a2y);
    var a1a2 = illustration.fAdd2DVectors(a1,a2, false);
    var M = { m00: a1x, m01: a2x,
              m10: a1y, m11: a2y};

    // draw determinant poly
    illustration.fAdd2DPolygon([origin, a1, a1a2, a2], 1.0, LIGHT_GRAY_COLOR, "rgba(150,150,150,0.2)", true);

    const c_mtx_y_middle = -1.4;
    const c_mtx_x = -1.5;
    var y_middle = illustration.fAdd1DPoint(c_mtx_y_middle, false);
    var x = illustration.fAdd1DPoint(c_mtx_x, false);

    // render matrix
    illustration.fAdd2x2MatrixUpdatable(x, y_middle, 2.5, 0, 1, M, RED_COLOR, GREEN_COLOR);

    // render inverse matrix
    const c_imtx_x = 1.5;
    var ix = illustration.fAdd1DPoint(c_imtx_x, false);
    var iM = illustration.fCreate2DMatrixInverse(M);
    illustration.fAdd2x2MatrixUpdatable(ix, y_middle, 2.5, 4, 5, iM, BLUE_COLOR, YELLOW_COLOR);

    // render column vectors of inverse matrix
    var ia1 = illustration.fAdd2DPoint(iM.m00, iM.m10);
    var ia2 = illustration.fAdd2DPoint(iM.m01, iM.m11);
    var ia1a2 = illustration.fAdd2DVectors(ia1, ia2, false);
    illustration.fAdd2DPolygon([origin, ia1, ia1a2, ia2], 1.0, LIGHT_GRAY_COLOR, "rgba(150,150,150,0.2)", true);
    illustration.fAdd2DLine(origin, ia1, BLUE_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DLine(origin, ia2, YELLOW_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DLine(origin, a1, RED_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DLine(origin, a2, GREEN_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, origin, a1, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, origin, a2, 1.0);


}
