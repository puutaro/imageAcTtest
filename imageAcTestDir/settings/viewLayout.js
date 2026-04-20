
---

settingImport=
	?importPath="${imageAcTestSettingTemplatePath}"
	?replace=
		&FRAME_TAG="speechModeFrame"
		&ON_FRAME_CLICK="ON"
		&SETTING_VAL_NAME="speechMode"
		&EDIT_LABEL="speech mode"
		&SETING_SELECT_LIST="All?Summary?Highlight?Clipboard"
		&SETTING_VALUE_LABEL_TAG="speechModeLabel".impEND

---

settingImport=
	?importPath="${imageAcTestSettingTemplatePath}"
	?replace=
		&FRAME_TAG="speedFrame"
		&ON_FRAME_CLICK="OFF"
		&SETTING_VAL_NAME="Speed"
		&SETTING_VALUE_LABEL_TAG="speedLabel"
		&ENABLE_BUTTON="ON"
		&PLUS_NUMBER="+ 1"
		&PLUS_THRESHOLD_CONDITION=`it < 100`
		&MINUS_NUMBER="- 1"
		&MINUS_THRESHOLD_CONDITION=`it > 0`.impEND

---

settingImport=
	?importPath="${imageAcTestSettingTemplatePath}"
	?replace=
		&FRAME_TAG="pitchFrame"
		&ON_FRAME_CLICK="OFF"
		&SETTING_VAL_NAME="Pitch"
		&SETTING_VALUE_LABEL_TAG="pitchLabel"
		&ENABLE_BUTTON="ON"
		&PLUS_NUMBER="+ 1"
		&PLUS_THRESHOLD_CONDITION=`it < 100`
		&MINUS_NUMBER="- 1"
		&MINUS_THRESHOLD_CONDITION=`it > 0`.impEND

---

settingImport=
	?importPath="${imageAcTestSettingTemplatePath}"
	?replace=
		&FRAME_TAG="toLangFrame"
		&ON_FRAME_CLICK="ON"
		&SETTING_VAL_NAME="toLang"
		&EDIT_LABEL="toLang"
		&SETING_SELECT_LIST="-?ja?en?zh?es?ko"
		&SETTING_VALUE_LABEL_TAG="toLangLabel".impEND

---

frame=
	|tag=toLangFrameSub
	|height=`100`
	|image=
		paths="google:SVG"
	|imageProperty=
		?height="60"
		?width="60"
		?bkColor="red",

----

contents=
	|tag=`centerFrame`
	|topToTop="PARENT"
	|startToEnd="iconFrame1"
	|endToEnd="PARENT"
	|bottomToBottom=`PARENT`
	|bkColor=lightGreen
	|height=`30`
	|text=
		displayText=`center`
	|textProperty=
		?width="WRAP"
		?height="WRAP"
		?gravity=start
		?size=`${linearFrameTextSize}`
		?strokeWidth=0
		?alpha=`${frameTextAlpha}`
		?style="bold"
	,
	|tag=iconFrame1
	|topToTop="PARENT"
	|startToStart="PARENT"
	|endToStart="leftFrame11"
	|bottomToBottom=`PARENT`
	|height=`80`
	|width=60
	|text=
		displayText=`11`
	|image=
		paths="google:SVG"
	|imageProperty=
		?height="60"
		?width="60"
		?bkColor="lightBlue",

	|tag=`leftFrame11`
	|topToTop="PARENT"
	|startToEnd="iconFrame1"
	|endToStart="endFrame"
	|bottomToTop=`leftFrame21`
	|height=`30`
	|text=
		displayText=`aa`
	|textProperty=
		?width="WRAP"
		?height="WRAP"
		?gravity=start
		?size=`20`
		?strokeWidth=2
		?alpha=`1`
		?style="bold"
	|image=
		paths="file:SVG"
	|imageProperty=
		?height="MATCH"
		?width="MATCH"
		?bkColor="lightBlue"
	,
	|tag=`leftFrame21`
	|topToBottom="leftFrame11"
	|startToEnd="iconFrame1"
	|endToStart="endFrame"
	|bottomToBottom=`PARENT`
	|bkColor=red
	|height=`30`
	|text=
		displayText=`21`
	|textProperty=
		?width="MATCH"
		?height="WRAP"
		?gravity=start
		?size=`${linearFrameTextSize}`
		?strokeWidth=0
		?alpha=`${frameTextAlpha}`
		?style="bold"
	,

	|tag=`endFrame`
	|topToTop="PARENT"
	|startToEnd="leftFrame11"
	|endToEnd="PARENT"
	|bottomToBottom=`PARENT`
	|bkColor=ao
	|height=`180`
	// |dimensionRatio="h, 1.74"
	|image=
		paths="ok:SVG"
	|imageProperty=
		?height="MATCH"
		?width="MATCH"
		?color="lightGreen"
	|text=
		displayText=`21`
	|textProperty=
		?width="MATCH"
		?height="WRAP"
		?gravity=start
		?size=`${linearFrameTextSize}`
		?strokeWidth=0
		?alpha=`${frameTextAlpha}`
		?style="bold"
	,


