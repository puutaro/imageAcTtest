
iVar=asyncToastMsg2InDown1
	?value="{{ MESSAGE }}"
	?iIf=aaEaualJudge
	?args=
		&target="aa"
		&matcher="=="
		&value=aa
		&glue="and"
		?func=debug.reflect
		?args=
			msg=`#{it}`
	?iIfEnd=aaEaualJudge
	?onReturn=`#{it}`
|iVar=toastMsg2InDown
	?await="asyncToastMsg2InDown1"
	?func=debug.reflect
	?args=
		msg=`#{asyncToastMsg2InDown1}`
	?func=debug.reflect
	?args=
		msg=`#{it}`
	?value=`#{it}`
|iVar=TOAST_MSG2_IN_DOWN
	?value=`#{toastMsg2InDown}`
|iReturn="${TOAST_MSG2_IN_DOWN}"