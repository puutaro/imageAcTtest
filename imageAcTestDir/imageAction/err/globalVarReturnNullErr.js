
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
|iVar=RECT_TEST_SAVE_UNDER2
	?func=debug.null
	?func=icon.svg
	?args=
		type="rect"
		&width=1000
		&height=1000
|iVar=runAsyncRECT_TEST_SAVE
	?iIf=aaEaualJudge
	?args=
		&target="aa"
		&matcher="=="
		&value=aa
		&glue="and"
		?func=file.save
		?args=
			savePath="/storage/emulated/0/Documents/cmdclick/AppDir/default/iDebug/irect1.png"
			&bitmapVarName=`#{RECT_TEST_SAVE_UNDER2}`
			// ?func=file.save
			// ?args=
			// 	savePath="/storage/emulated/0/Documents/cmdclick/AppDir/default/irect2.png"
			// 	&bitmapVarName=`#{asyncRectTestSave2}`
	?iIfEnd=aaEaualJudge