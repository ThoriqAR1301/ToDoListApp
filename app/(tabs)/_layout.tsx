import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Rect, Circle, Polyline, Line } from 'react-native-svg';
import { useColors } from '../../context/ThemeContext';


function IconTasks({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="1.8"/>
      <Path d="M8 12l3 3 5-5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

function IconTasksFilled({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="3" width="18" height="18" rx="3" fill={color}/>
      <Path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

function IconFocus({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="3" fill={color}/>
      <Path
        d="M3 9V5.5A2.5 2.5 0 015.5 3H9M15 3h3.5A2.5 2.5 0 0121 5.5V9M21 15v3.5A2.5 2.5 0 0118.5 21H15M9 21H5.5A2.5 2.5 0 013 18.5V15"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"
      />
    </Svg>
  );
}

function IconFocusFilled({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="4" fill={color}/>
      <Path
        d="M3 9V5.5A2.5 2.5 0 015.5 3H9M15 3h3.5A2.5 2.5 0 0121 5.5V9M21 15v3.5A2.5 2.5 0 0118.5 21H15M9 21H5.5A2.5 2.5 0 013 18.5V15"
        stroke={color} strokeWidth="2" strokeLinecap="round"
      />
    </Svg>
  );
}

function IconArchive({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="4" width="20" height="4" rx="1.5" stroke={color} strokeWidth="1.8"/>
      <Path
        d="M4 8v10a2 2 0 002 2h12a2 2 0 002-2V8"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"
      />
      <Path d="M10 13h4" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </Svg>
  );
}

function IconArchiveFilled({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="4" width="20" height="4" rx="1.5" fill={color}/>
      <Path
        d="M4 8v10a2 2 0 002 2h12a2 2 0 002-2V8"
        stroke={color} strokeWidth="2" strokeLinecap="round" fill={color} fillOpacity="0.2"
      />
      <Path d="M10 13h4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </Svg>
  );
}

function IconProfile({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8"/>
      <Path
        d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
        stroke={color} strokeWidth="1.8" strokeLinecap="round"
      />
    </Svg>
  );
}

function IconProfileFilled({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" fill={color}/>
      <Path
        d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
        stroke={color} strokeWidth="2.5" strokeLinecap="round"
      />
    </Svg>
  );
}

interface TabIconProps {
  focused: boolean;
  label: string;
  icon: React.ReactNode;
  iconFilled: React.ReactNode;
  colors: ReturnType<typeof useColors>;
}

function TabIcon({ focused, label, icon, iconFilled, colors }: TabIconProps) {
  return (
    <View style={styles.tabItem}>
      <View style={[
        styles.iconWrap,
        focused && { backgroundColor: colors.primaryLight },
      ]}>
        {focused ? iconFilled : icon}
      </View>
      <Text style={[
        styles.tabLabel,
        { color: focused ? colors.primary : colors.textTertiary },
        focused && styles.tabLabelActive,
      ]}>
        {label}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const colors = useColors();

  const TAB_SCREENS = [
    {
      name: 'tasks',
      label: 'Tasks',
      icon:       (c: string) => <IconTasks color={c} />,
      iconFilled: (c: string) => <IconTasksFilled color={c} />,
    },
    {
      name: 'focus',
      label: 'Focus',
      icon:       (c: string) => <IconFocus color={c} />,
      iconFilled: (c: string) => <IconFocusFilled color={c} />,
    },
    {
      name: 'archive',
      label: 'Arch',
      icon:       (c: string) => <IconArchive color={c} />,
      iconFilled: (c: string) => <IconArchiveFilled color={c} />,
    },
    {
      name: 'profile',
      label: 'Profile',
      icon:       (c: string) => <IconProfile color={c} />,
      iconFilled: (c: string) => <IconProfileFilled color={c} />,
    },
  ];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 72,
          paddingBottom: 8,
          paddingTop: 4,
          elevation: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
        },
        tabBarShowLabel: false,
      }}
    >
      {TAB_SCREENS.map((screen) => (
        <Tabs.Screen
          key={screen.name}
          name={screen.name}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                label={screen.label}
                icon={screen.icon(focused ? colors.primary : colors.textTertiary)}
                iconFilled={screen.iconFilled(colors.primary)}
                colors={colors}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}


const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconWrap: {
    width: 44,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  tabLabelActive: {
    fontWeight: '700',
  },
});