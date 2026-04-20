

imageAction=
	// |iVar=ASYNC_RECT_TEST_SAVE1
	// 	?func=icon.svg
	// 	?args=
	// 		type="rect"
	// 		&width=200
	// 		&height=200
	// |iVar=runAAA
	// 	?await="bb"

// 	|iAcVar=RECT_TEST_SAVE2
// 		?importPath=`${imageAcTestImageActionDirPath}/imageAcImport1.js`
	|iAcVar=asyncRECT_TEST_SAVE1
		?importPath=`${imageAcTestImageActionNormalDirPath}/imageAcImport1.js`
	|iVar=runAsyncRECT_TEST_SAVE
		?await="asyncRECT_TEST_SAVE1"
		?iIf=aaEaualJudge
		?args=
			&target="aa"
			&matcher="=="
			&value=aa
			// &matchType="!="
			// &value=aa
			// &concatCondition="or"
			?func=file.save
			?args=
				savePath="/storage/emulated/0/Documents/cmdclick/AppDir/default/iDebug/irect1.png"
				&bitmapVarName=`#{asyncRECT_TEST_SAVE1}`
			// ?func=file.save
			// ?args=
			// 	savePath="/storage/emulated/0/Documents/cmdclick/AppDir/default/irect2.png"
			// 	&bitmapVarName=`#{asyncRectTestSave2}`
		?iIfEnd=aaEaualJudge