<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '~/utils/cn'

defineOptions({ inheritAttrs: false })

const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-clay-dark text-sand hover:bg-clay',
        secondary: 'border border-lagoon text-lagoon hover:bg-lagoon hover:text-sand',
        text: 'text-lagoon underline-offset-4 hover:underline'
      },
      size: {
        default: 'h-11',
        compact: 'h-11 px-4',
        large: 'h-12 px-6'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default'
    }
  }
)

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>

const props = withDefaults(defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'default',
  type: 'button'
})
</script>

<template>
  <button
    v-bind="$attrs"
    :type="props.type"
    :disabled="props.disabled"
    :class="cn(buttonVariants({ variant: props.variant, size: props.size }), $attrs.class as string)"
  >
    <slot />
  </button>
</template>
