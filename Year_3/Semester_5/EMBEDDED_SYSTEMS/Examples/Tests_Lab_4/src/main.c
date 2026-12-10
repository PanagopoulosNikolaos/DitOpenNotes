#include <intrinsics.h>
#include <msp430.h>

#define MCLK_FREQ_HZ            1048576UL

#pragma vector = TIMER0_A0_VECTOR
__interrupt void Timer_A(void) {

    P1OUT ^= BIT0;
}

static void configureGpio(void) {

    P1OUT &= ~BIT0;             // Ensures LED1 starts off before direction is set.
    P1DIR |= BIT0;              // Configures P1.0 (Red LED1) as output.
    TA0CCR0 = 62500;
    TA0CCTL0 = CCIE;            // Enables CCR0 compare interrupt in TA0CCTL0, not TA0CCR0.
    TA0CTL = TASSEL_2 | ID_3 | MC_1 | TACLR;  // Clocks Timer0_A from SMCLK/8 in Up mode.
}

int main(void) {

    WDTCTL = WDTPW | WDTHOLD;   // Stops watchdog timer to prevent unintended resets.

    configureGpio();
    __enable_interrupt();       // Sets GIE in SR so Timer0_A0 interrupts can fire.
    // _BIS_SR(GIE);
    // _bis_SR_register(LPM3_bits + GIE);
     __bis_SR_register(LPM0_bits | GIE);
    
    while (1) {}

    return 0;
}