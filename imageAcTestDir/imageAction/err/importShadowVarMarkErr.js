
imageAction=
	|iVar=toastMsg2InDown
		?func=icon.svg
		?args=
			type="rect"
			&width=1000
			&height=1000
	|iAcVar=asyncToastMsgInTop
		?importPath=`${imageAcTestImageActionErrImportDirPath}/importShadowVarMarkErr.js`
		?replace=
			MESSAGE=`#{toastMsg2InDown}`
	|iVar=runToast
		?await="asyncToastMsgInTop"
		?func=file.save
		?args=
			savePath="/storage/emulated/0/Documents/cmdclick/AppDir/default/iDebug/irect1.png"
			&bitmapVarName=`#{asyncToastMsgInTop}`