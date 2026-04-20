
|iVar=asyncRECT_TEST_SAVE_UNDER2
	?func=icon.svg
	?args=
		type="rect"
		&width=1000
		&height=1000
|iVar=RECT_TEST_SAVE_UNDER2
	?await="asyncRECT_TEST_SAVE_UNDER2"
	?func=debug.reflect
	?args=
		type=`#{asyncRECT_TEST_SAVE_UNDER2}`,
