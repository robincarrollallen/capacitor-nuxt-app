export const NavigationProps = {
	title: {
		type: String,
		required: true
	},
	content: {
		type: String,
		required: false
	},
	link: {
		type: String,
		required: false
	},
	arrow: {
		type: Boolean,
		required: false
	}
}

export type NavigationPropsType = ExtractPropTypes<typeof NavigationProps>
